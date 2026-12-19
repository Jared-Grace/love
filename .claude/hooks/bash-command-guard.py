#!/usr/bin/env python3
"""PreToolUse hook for the Bash tool. Two-directional guard around the
verb-prefix rules in permissions.allow (e.g. "Bash(cat:*)", "Bash(find:*)").

Those rules match by literal prefix on the *whole* command string, with no
awareness of shell grammar. That cuts both ways:

  1. Too narrow: `for f in *.mjs; do cat -n "$f"; done` doesn't start with
     an allowed verb ("for" isn't allowed), so it always prompts even
     though every command actually run inside the loop is on the allow
     list.
  2. Too broad: `find . && rm -rf ~` DOES start with "find", so the naive
     prefix match silently approves the whole string - "&& rm -rf ~" and
     all - since the matcher never looks past the leading token. Note
     this specific example still correctly forces "ask" below: unqualified
     "rm" isn't itself a verb in permissions.allow in this repo, so the
     second command fails the same allowlist check as the first.

This hook parses the command with a small quote-aware tokenizer that
understands a deliberately narrow shape: a chain of statements joined by
any mix of ';', '|', '&&', '||', where each statement is a plain simple
command, a 'for VAR in LIST; do CMDS; done' loop, or an
'if COND; then CMDS; [elif COND; then CMDS;]* [else CMDS;] fi' conditional.
for/if blocks may nest inside one another's bodies to any depth - the body
of a loop or a branch is itself just another such statement chain,
validated by the same recursion (see check_statements / check_for_loop /
check_if). Every simple command's verb, wherever it appears - in the
top-level chain, inside a loop body, or inside any condition or branch of
an if - must independently be in permissions.allow; conditional vs.
unconditional execution doesn't matter, since the check is about which
verbs can run, not when. The loop-control builtins break and continue are
also allowed inside a body (they run no external command; see
SAFE_BUILTINS). Anything outside that grammar (redirection, subshells,
backgrounding, other control flow such as while/until/case) is deliberately
left unparsed and falls through to a real prompt.

Two constructs that once fell in that "left unparsed" bucket are now
parsed, because doing so extends the exact same verb-allowlist guarantee
rather than weakening it:

  - Leading `VAR=...` assignments on a simple command are stripped before
    the verb check (a simple command that is *only* assignments runs no
    verb at all and is safe on its own). Any `$(...)` in an assignment's
    right-hand side is validated the same way as anywhere else. The one
    carve-out is assignments to execution-influencing names (PATH, LD_*,
    DYLD_*, IFS, GLOBIGNORE, CDPATH, BASH_ENV/ENV, PROMPT_COMMAND, PS4,
    BASH_FUNC_*, SHELLOPTS/BASHOPTS - see DANGEROUS_ASSIGN_NAMES): those
    fail closed to a real prompt, since they could change how a following
    trusted verb is resolved or what it loads.
  - `$(...)` command substitution is parsed by extracting its inner command
    and requiring *that* command to be entirely trusted verbs too (see
    tokenize / _scan_substitution / is_safe's subst_validator), then
    collapsing the whole substitution to an opaque placeholder. Running the
    substitution is thus trusted exactly as much as running its inner
    command standalone; the text it *produces* is never trusted, so a
    command whose verb comes from a substitution (`$(echo grep) x`) still
    prompts. Backtick substitution stays rejected - only `$(...)` is
    parsed.

Characters that only have special meaning to the shell when unquoted
(the pipeline/redirection/grouping/background operators) are treated as
plain literal text when they appear inside single or double quotes -
matching actual shell quoting rules - so a quoted regex alternation
pattern containing a literal pipe character doesn't get misidentified
as an unparsed shell pipe.

Redirection is unsupported in general (see above), with four narrow
exceptions that are parsed and allowed inline regardless of the target
verb's trust level: redirecting to `/dev/null` (e.g. `2>/dev/null`,
`>/dev/null`, `>>/dev/null`), fd-dup redirects (`&1`/`&2`, e.g.
`2>&1`, `1>&2`), redirecting into this project's Bash-writable
scratchpad (SCRATCHPAD_PREFIX, e.g. `> /tmp/claude-1000/-home-j-a-repos-love/x/scratchpad/out.txt`),
and redirecting into this project's gitignored throwaway directory
(SCRIPTS_TEMP_PREFIX, e.g. `> scripts/temp/out.json`, or the same
folder spelled from the root).
The first two are safe by construction - neither can write to an
arbitrary file. The last two are safe for a different reason: neither
grants a new capability at all, each just extends a capability the
Bash/Write/Edit tools already have unconditionally in that directory
(see permissions.allow's `Write(/tmp/claude-1000/-home-j-a-repos-love/**)`
and `Edit(<repo>/scripts/temp/**)`) to the shell-redirect surface too.
Both target paths are validated with a strict character allowlist
(no `$`, backticks, `(`, `<`, spaces, quotes, etc. can sneak through)
plus an exact-prefix + normpath-equality check that rejects `../`
traversal and double slashes - so this can't be abused to redirect
outside those two directories. None of these four exceptions weakens
the guarantee that every *other* write-capable construct still forces
a real prompt.

The two writable directories are deliberately not the same thing. The
scratchpad is the general one and nothing else can reach it; scripts/temp/
is inside the repo, which is exactly why it earns its place here - the
sandboxed throwaway node can only read under the repo, so output a scratch
script has to read back cannot live in the scratchpad at all.

  - If the whole command parses into that narrow shape AND every simple
    command's verb is already in permissions.allow: emit "allow" (closes
    gap #1 - loops/sequences of already-trusted commands stop prompting).
  - If the command does NOT parse safely, but its raw text starts with a
    verb that IS in permissions.allow (so the native prefix rule would
    otherwise have silently approved it): emit "ask", forcing a real
    prompt instead of letting the trailing content ride along on the
    leading verb's trust (closes gap #2).
  - Otherwise: stay silent and let normal permission handling proceed
    unchanged (this is the case for any command whose leading verb isn't
    on the allow list at all - nothing to add or restrict here).

`xargs` is treated as transparent rather than as a verb of its own:
`xargs cat` is checked as `cat`, `xargs git status` is checked as `git
status`, etc. - `verb_of` recurses past a leading `xargs` token straight
into whatever command follows it, so no separate "Bash(xargs cat:*)"
style rule is ever needed. This is deliberately narrow: it only recurses
when the token right after `xargs` is not itself a flag (does not start
with `-`). `xargs -I{} rm {}` or `xargs -0 sh -c ...` do NOT recurse and
so are never auto-approved by this path - parsing which xargs flags take
a following value (`-I`, `-n`, `-P`, `-a`, `-d`, `-L`, `-s`, ...) well
enough to reliably find the real command word is more complexity than
this hook is willing to trust itself with, so any flagged invocation
just falls through to a real prompt instead of being guessed at. Note
that unlike the git/node case, this never widens permissions.allow
itself - `xargs cat` is approved because `cat` already is, not because
of any new rule - so adding a command to the safe-verb list automatically
makes the flagless `xargs <that command>` form safe too, without an
separate xargs-specific entry.

`timeout` gets the same transparent treatment, narrowed the same way:
`verb_of` recurses past `timeout <DURATION>` into whatever follows only
when DURATION matches TIMEOUT_DURATION_RE - a bare number with an
optional single s/m/h/d suffix (`30`, `2.5`, `10m`) - so `timeout 30 git
status` is checked as `git status`. Its flags (`-k`/`--kill-after`,
`-s`/`--signal`, `--foreground`, `--preserve-status`, `-v`) are unwrapped
too, by an allowlist rather than by skipping anything spelled with a dash:
they decide which signal is sent and when, and none of them names a file or
changes which command runs, so `timeout -k 5 900 git status` is the same
`git status` as the bare form. That is where timeout parts company with
xargs rejecting `-I{}`, which moves the arguments. Like xargs, this only
ever reaches verb_of's
safe_verbs lookup - it does not unwrap the leading `timeout <DURATION>`
before the exact-command check in check_simple_commands or before any of
the is_safe_* exact-shape templates (is_safe_sed, is_safe_sandboxed_node_*,
etc.), so e.g. `timeout 60 node scripts/r.mjs ai_git` still isn't auto-approved
even though `node scripts/r.mjs ai_git` alone is - only plain verb-list rules
(Bash(verb:*)) get the benefit of a timeout wrapper.

A fifth exception, `is_safe_bare_mount`, auto-allows `mount` invoked with
zero arguments - the read-only form that just lists current mounts. No
blanket `Bash(mount:*)` rule exists because `mount SRC DST` (and mount's
other argument forms - remount, bind mounts, `-o` options, etc.) actually
changes system state; the exception is deliberately exact-shape (no
arguments at all, not a flag blacklist) for the same reason `is_safe_sed`
and the sandboxed-node templates are exact-shape rather than pattern-matched.

Note this hook can only ever narrow what would already prompt or widen an
existing allow rule's scope to loops/sequences - it never grants a verb
that wasn't already independently allowed in permissions.allow.

One additional, separately-gated exception exists outside the verb
allowlist entirely: a single exact template for running an ad-hoc `node
-e` snippet under real sandboxing rather than trusting the source text.
`node -e` is otherwise never auto-approved (arbitrary JS can shell out,
touch the network, or read/write any file the process can reach - a
verb-prefix check has no visibility into what happens after `-e`, and
blocklisting dangerous identifiers in the script text is not real safety
since it's trivially bypassed, e.g. `globalThis['requ'+'ire']`). Instead
`is_safe_sandboxed_node_eval` recognizes exactly one token-for-token
shape - `unshare --net --map-root-user -- node --permission
--allow-fs-read=<abs path under this repo> -e <script>` - and grants that
regardless of the script's content, because the safety guarantee here
comes entirely from the OS/runtime sandboxing flags, not from parsing
the JS. Verified experimentally: Node's `--permission` model blocks fs
write, fs read outside the allowed path, child_process, workers,
addons, and wasi by default, but does NOT block outbound network
(fetch() succeeded in testing even with `--permission
--allow-fs-read=...` alone) - `unshare --net` closes that gap
independently. `--map-root-user` just lets an unprivileged user create
the namespace; it grants no real host privileges. Any deviation from
the exact template (extra flags, a relative or out-of-repo read path,
missing `--net`) is deliberately rejected rather than pattern-matched
loosely, since this check's whole job is to make sure nothing broader
than the tested guarantee ever slips through. This is also why no
generic `Bash(unshare:*)` or `Bash(node:*)` rule is added to
permissions.allow - that would let the native prefix matcher wave
through `unshare ... -- rm -rf ~` or `node -e '<anything>'` unrelated to
this template.

Beyond merely not auto-approving it, a raw `node -e`/`--eval`/`-p`/`--print`
that is NOT this exact sandboxed template is actively DENIED (see
find_raw_node_eval / main), rather than left to fall through to a human
approval prompt. The reasoning: with several agents sharing one human
approver, a stream of un-vettable `node -e` prompts (often referencing a
script the prompt text doesn't even show) has negative value - the human
can't realistically review each one, so a rubber-stamped prompt is just
cost. The guard therefore refuses it outright and points the caller at the
two supported paths instead: the sandboxed read-only template above, or a
committed `scripts/r.mjs` function invoked as `node scripts/r.mjs <fn>
<args>` (allow-listed once per function via a `Bash(node scripts/r.mjs
<fn>:*)` rule, after which args flow through freely). Detection is
tokenizer-based and quote-aware, so a literal `node -e` inside a quoted
argument (`grep 'node -e' file`) is never mistaken for an actual
invocation, and any command the tokenizer can't parse falls through to
normal handling rather than being force-denied on a guess.

A second exact template, `is_safe_sandboxed_node_script`, extends the
same idea to running a *file* instead of an inline `-e` string:
`unshare --net --map-root-user -- node --permission
--allow-fs-read=<abs path under this repo> scripts/temp/<name>.mjs
[arg ...]`. Same sandboxing guarantee, same "exact shape or reject"
posture, but two extra restrictions specific to running a file: (1) `--allow-fs-write` is
never part of the accepted template, so these scripts can only read and
print, never modify the repo - if a scratch script needs to write, that
is deliberately not handled by this template; (2) the script path itself
must resolve (same normpath-equality + character-allowlist check used
for the scratchpad case) to something under `scripts/temp/` specifically
- this keeps the template from being reusable to silently run a script
with real side effects elsewhere in the repo (e.g. `scripts/g.mjs`).
`--allow-fs-read` still grants read of the whole repo tree (not just
`scripts/temp/`), same as the `-e` template - acceptable here because
this repo keeps all secrets outside the repo folder.

A third exception, `is_safe_sed`, takes the same "exact shape or reject"
approach for `sed` (no `Bash(sed:*)` entry exists in permissions.allow at
all - this check is the only path by which a sed invocation is ever
auto-allowed). `-i`/`--in-place` (arbitrary file overwrite) is the obvious
risk, but GNU sed has two more independent of -i: the `e` command/flag
executes the pattern space (or an explicit command) as a shell command -
arbitrary code execution - and the `w`/`W` command writes matched output
to an arbitrary file path - an arbitrary-file-write primitive. `-f`/
`--file=` is rejected outright because it reads the real script from a
file this hook never sees. Reliably telling "e"/"w" apart as a trailing
command/flag versus just a literal letter inside someone's regex pattern
or replacement text isn't doable with regex short of a real sed parser, so
this deliberately does not attempt a blacklist scan for those letters
anywhere in the script (that either false-positives on harmless scripts or
false-negatives on obfuscated ones). Instead it only auto-allows a single
`sed` [`-n`] followed by one `-e SCRIPT` or one bare positional SCRIPT,
where SCRIPT matches SED_SCRIPT_RE: a plain `s/PATTERN/REPLACEMENT/FLAGS`
substitution (FLAGS restricted to digits/g/p/I/i/M/m, excluding e and w),
or a single address (line number, `$`, or one `/regex/`, optionally a
range of two) followed by only `d` or `p`. Any trailing argument that
still starts with `-` fails the check - which is what rejects -i, -f,
--posix, and a second chained -e (chaining lets a second -e's `w`/`e`
command ride in after a first, innocuous-looking one) without needing to
enumerate each flag by name. Anything outside this narrow shape - other
delimiters (`s#..#..#`), multiple semicolon-joined commands in one script,
a/i/c text-insertion commands, negation (`!`), etc. - falls through to a
real prompt rather than being pattern-matched loosely, same posture as
every other exception in this file.

A sixth exception, `is_safe_claude_temp_rm`, is the other direction from
the sandboxed-node/sed templates: instead of trusting one exact command
shape regardless of target, it trusts one narrow *verb* (`rm`, file-only -
no -r/-R/-d/long-options) whenever every argument resolves to a path
strictly inside a short fixed list of directories nothing but Claude Code
tooling ever writes to (CLAUDE_TEMP_RM_PREFIXES: this repo's scratchpad,
plus the /tmp/claude-code-lock-claude/<session>/ dirs the lock hooks use
for their hold/holder.pid/acquired sentinel files). Bare `rm` is
deliberately never a trusted verb anywhere else in this file - the whole
point here is that "target is provably inside a Claude-owned /tmp
directory" is a narrower, safer condition than "verb is rm", not a
loosening of it. Path validation reuses the same character-allowlist +
normpath-equality checks as is_safe_scratchpad_target, so `../` traversal
or a glob character (which would need real shell expansion this hook
never performs) both fail closed to a real prompt.

A seventh exception, `is_safe_verify_html_rm`, is the same idea as
`is_safe_claude_temp_rm` applied to a different Claude-owned location:
file-only `rm` (same flag restriction, 'v'/'f' only) where every argument is
an absolute path under `<repo>/web/public/` whose basename matches
`tmp_verify_<name>.html`. These are scratch files created for manual
in-browser verification (see the `verify` skill) - they have to live under
`web/public/` rather than the real /tmp scratchpad because that's the directory
vite actually serves, but they're just as disposable as anything in the
scratchpad once verification is done. The basename pattern is deliberately
narrow (fixed `tmp_verify_` prefix, `.html` suffix, no `../` - same
character-allowlist + normpath-equality checks as everywhere else in this
file) so this can't be widened into a general "rm anything under web/public/"
capability.

An eighth exception, `is_safe_git_rm_tmp`, covers `git rm <files...>`
where every argument's basename matches the user's own `_tmp_` scratch
naming convention (e.g. `_tmp_codemod.mjs`). `git rm` isn't in
permissions.allow at all otherwise - it removes a tracked file from both
the working tree and the index, the same destructive-operation class as
bare `rm`. Unlike the other rm exceptions above, this one isn't scoped to
a fixed Claude-owned directory - it trusts a basename convention instead,
which is a strictly weaker guarantee (nothing stops some other real file
in the repo from coincidentally starting with `_tmp_`), so it's kept
stricter than those in every other respect: no flags are accepted at all
(not even 'v'/'f' - notably no -r/-R, so a same-prefixed directory can
never be removed this way, and no -f/--cached, so git's own refusal to
touch a file that has uncommitted local modifications stays intact as a
real safety net rather than being bypassed), plus the same no-absolute-
path, no-`../`-traversal checks used everywhere else in this file.

A ninth exception, `is_safe_curl_read`, is the first one in this file for
a tool capable of outbound network requests at all - no `Bash(curl:*)`
rule exists, since beyond networking, curl can also write arbitrary files
(-o/-O) or upload local file contents to a remote host (-T/--upload-file,
-d/--data, -F). Two things bound it, and both have to hold. The URL must
name a host this repo published itself (CURL_READ_HOSTS, generated from
js/curl_read_hosts.mjs, over https only) or an address that never leaves
the building (CURL_LOCAL_HOST_RE - loopback, a private range, a `.local`
name - recognized by shape so that no personal machine's name is written
into a public file). And every flag must be named in an allowlist whose
value-taking members each have their value checked: -o must be /dev/null
or this session's scratchpad, -w may print only curl's own post-transfer
metadata (is_safe_curl_write_out), -H may set only a caching or accept
header, a time limit must be a number. Exactly one non-flag word is
allowed and it is the URL.

This started as one exact 7-word shape, `curl -s -o /dev/null -w FORMAT
URL` against localhost, and was widened after measurement: over twenty
days, 81 recorded interruptions were plain fetches of this project's own
deployed files, written in four different flag orders. An exact shape
cannot cover that without becoming a list of exact shapes, so the
allowlist moved from the word order to the flags themselves. What did not
change is the posture - a flag outside the set is not blacklisted, it is
simply absent, so -T, -d, -F, -O, -K, -u, --cookie and -L (which would
follow a redirect straight off the pinned host) all fall through to a real
prompt exactly like the sandboxed-node templates. It is also the one
exception besides those templates that reads the word list with `timeout
<dur>` / `time` already taken off, because a fetch is the one thing here
that waits on somebody else and so is written with a time limit in front
of it more often than not.

A tenth exception, `is_safe_scripts_temp_rm`, is the same shape as
`is_safe_verify_html_rm` applied to this repo's `scripts/temp/` throwaway
directory: file-only `rm` (same 'v'/'f'-only flag restriction) where every
argument is an absolute path to a direct child of `<repo>/scripts/temp/`.
That directory is gitignored (`/scripts/temp/`) and is the sanctioned home
for disposable one-off scripts (see the sandboxed-node-script template,
which only ever runs files from there), so anything directly inside it is
as disposable as the scratchpad - no basename pattern is needed the way
`is_safe_verify_html_rm` needs one for `web/public/` (which also holds real,
served files). Path validation reuses the same character-allowlist +
normpath-equality + direct-child checks as everywhere else, so `../`
traversal, a nested subdirectory, or a glob character all fail closed to a
real prompt.

A fourth check, `is_dangerous_find`, goes the other direction: it
*narrows* an existing broad allow rule instead of adding a new auto-allow
path. `Bash(find:*)` is in permissions.allow for ordinary read-only
lookups, but verb_of() only ever looks at the leading token - it has no
idea whether the rest of a `find` invocation is `-iname foo -type f` or
`-delete`. Since a single unchained `find ...` command parses as one
ordinary simple command whose verb ("find") is already trusted, it would
otherwise sail through as a silent "allow" despite being able to
delete/overwrite arbitrary files (-delete/-fls/-fprint/-fprint0/
-fprintf) or run arbitrary commands with no visibility into what
(-ok/-okdir, which prompt at runtime themselves - a different trust model
than this hook reasons about, so still blocked here rather than treated
as equivalent to a vetted -exec). check_simple_commands rejects any
`find` call carrying one of those flags before it ever consults
safe_verbs, which falls through to the same "ask" path as any other
unsafe command - a real prompt instead of a missed hole. Unlike
is_safe_sed's blacklist-scan avoidance, a plain token scan is safe to use
here because find's action flags are always their own separate shell
word; the only false positive is a flag's own argument happening to
spell one (`find . -name -exec`), which just costs an extra prompt.

`-exec`/`-execdir` are handled separately, by `is_safe_find_exec`, rather
than blocked outright like the flags above. The command they run is its
own clearly-delimited word sequence - the same shape xargs' target
command is in (see above) - so instead of blocking on sight it's checked
against safe_verbs the same way. Requires exactly one -exec/-execdir in
the whole invocation (so trust never has to reason about two differently
-targeted actions), no other DANGEROUS_FIND_FLAGS before it, a literal
`{}` in its clause, and the clause to run all the way to the end of the
simple command (only a trailing `+` - immediately after `{}`, per find's
own syntax rules for that form - is stripped). That last constraint is
what rejects anything chained after the -exec clause (e.g. `find X -exec
cat {} + -delete`) rather than risking a parse that silently drops a
trailing dangerous flag. It's also forced by a quirk of tokenize(): an
escaped `\\;` and a real shell `;` both collapse to the identical string
token, and tokenize()'s dedup step merges adjacent `;` tokens, so a
`\\;`-terminated clause never survives as a distinguishable trailing
token to strip in the first place - the words list for this simple
command already ends exactly at the clause boundary by the time it
reaches this function. Net effect: `find ... -exec cat {} \\;` (or
`... -exec grep foo {} +`) auto-approves when the target verb is already
trusted, while any find invocation this shape can't confidently parse -
multiple actions, other dangerous flags, trailing content after the
clause, an unsafe target verb - falls through to a real prompt exactly
as before.
"""
import json
import os
import re
import sys


REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))

SETTINGS_PATHS = [
    os.path.expanduser("~/.claude/settings.json"),
    os.path.join(REPO_ROOT, ".claude/settings.json"),
    os.path.join(REPO_ROOT, ".claude/settings.local.json"),
]

# Mirrors the Write/Edit/Read/rm/mkdir/mv scratchpad rules already granted
# in permissions.allow (e.g. "Write(/tmp/claude-1000/-home-j-a-repos-love/**)").
# Derived, not hardcoded, so it tracks the repo path and uid automatically.
SCRATCHPAD_PREFIX = f"/tmp/claude-{os.getuid()}/{REPO_ROOT.replace(os.sep, '-')}/"

SAFE_SCRATCHPAD_PATH_RE = re.compile(r"^[A-Za-z0-9_./-]+$")

# Same character allowlist as the scratchpad case, applied to the
# relative script path accepted by is_safe_sandboxed_node_script.
SAFE_TEMP_SCRIPT_PATH_RE = re.compile(r"^[A-Za-z0-9_./-]+$")
# A sandboxed script's argument may also read a plain variable (`gitignore/$f`
# in a `while read f` loop): whatever it expands to lands after the script
# path, so node hands it to the script, and argv cannot escalate there. Only
# `$name` / `${name}`, and a `$(...)` only once tokenize has validated its
# inner command and collapsed it to SUBSTITUTION_PLACEHOLDER (\x00): running
# that command is already trusted, and the text it prints is only argv here.
# A comma is let in too: a comma-joined list is how this repo passes a set,
# and with braces refused a comma means nothing to the shell. A caret is let
# in for the regex a search script takes (`'^trespass'`): bash gives it a
# meaning only as interactive history at the start of a line, never here.
SAFE_TEMP_SCRIPT_ARG_RE = re.compile(
    r"^(?:[A-Za-z0-9_.,/^\x00-]|\$[A-Za-z_][A-Za-z0-9_]*|\$\{[A-Za-z_][A-Za-z0-9_]*\})+$"
)
SCRIPTS_TEMP_PREFIX = "scripts/temp/"
# The same throwaway directory spelled from the root, so a redirect target
# written either way is recognized. Derived from REPO_ROOT for the same
# reason SCRATCHPAD_PREFIX is - a written-down path goes stale silently.
SCRIPTS_TEMP_PREFIX_ABSOLUTE = os.path.join(REPO_ROOT, SCRIPTS_TEMP_PREFIX)

# Directories that only Claude Code's own tooling writes into - never a
# real project path a user would mind losing a file from. Used by
# is_safe_claude_temp_rm below. Deliberately a short fixed list, not a
# broad pattern like "/tmp/claude-*", so this can't be widened by
# accident to some unrelated /tmp/claude-flavored directory a human
# happens to be using for something else.
CLAUDE_TEMP_RM_PREFIXES = (
    SCRATCHPAD_PREFIX,
    "/tmp/claude-code-lock-claude/",
)

RESERVED_WORDS = {
    "for", "in", "do", "done", "if", "then", "elif", "else", "fi",
    "while", "until", "case", "esac", "function", "select",
}
# `time` is deliberately NOT reserved here. Alone among bash's keywords it
# introduces no structure - `time CMD` runs exactly CMD and prints a duration
# to stderr - so it gets the same transparent unwrapping as xargs/timeout in
# verb_of, and the inner command is still checked entirely on its own merits.
# Leaving it in RESERVED_WORDS would make check_simple_commands raise
# Unsupported at the reserved-word floor before verb_of ever saw it.

# Loop-control builtins. They run no external command and touch nothing on
# disk or the network - `break`/`continue` only alter control flow within an
# enclosing loop - so they're always safe as a simple command's verb, even
# though no Bash(break:*)/Bash(continue:*) rule exists (and shouldn't: these
# words have no meaning outside a loop body). A numeric argument (`break 2`)
# is inert; a `$(...)` argument was already validated by tokenize like
# anywhere else.
#
# `true`/`false` are here for the same reason: they run nothing and only set
# an exit status. They are also what makes `while true; do …; done` reachable
# at all - the loop condition is verb-checked like any other command, so
# without them the most common loop header would always prompt no matter how
# trusted the body.
SAFE_BUILTINS = {"break", "continue", "true", "false"}

# Block-structure keywords this hook parses (in addition to plain simple
# commands): `for … done` / `while … done` / `until … done` loops and
# `if … fi` conditionals, which may nest freely inside one another's bodies.
# split_blocks() keeps each such block together as one statement via
# opener/closer depth tracking; check_for_loop / check_while / check_if then
# validate its exact shape and recurse into its body via check_statements.
#
# `case … esac` is deliberately NOT modelled: its patterns need `)` and `;;`,
# and `(`/`)` are in DANGEROUS_CHARS, so a case statement is rejected during
# tokenize before any block parsing could see it. Supporting it means
# loosening the tokenizer on a fail-closed path - a much larger change than
# adding a block shape. It keeps falling through to a real prompt.
BLOCK_OPENERS = {"for", "while", "until", "if"}
BLOCK_CLOSERS = {"done", "fi"}
# Words after which the next word is again the first word of a command.
BLOCK_BODY_STARTERS = {"do", "then", "else", "elif", "if", "while", "until"}


def block_keyword(tokens, j):
    """tokens[j] when bash would read it as a keyword - the first word of a
    command - and None otherwise. `echo $c done` prints the word and closes
    nothing; every depth count over blocks asks through here, so none of
    them can mistake an argument for a closer, opener or branch word."""
    if j == 0 or tokens[j - 1] in SEPARATORS:
        return tokens[j]
    if block_keyword(tokens, j - 1) in BLOCK_BODY_STARTERS:
        return tokens[j]
    return None

DANGEROUS_CHARS = set("`<{}()")

# A single command-substitution `$(...)` collapses to this placeholder word
# once its inner command has been recursively validated (see tokenize /
# _scan_substitution). It is deliberately a value that can never itself be a
# trusted verb or a valid assignment name, so a command whose verb *comes
# from* a substitution (`$(echo grep) foo`) still falls through to a prompt -
# only the already-validated act of running the inner command is trusted, not
# whatever text it prints.
SUBSTITUTION_PLACEHOLDER = "\x00"

# Real statement separators are emitted as sentinel tokens prefixed with \x1e
# (ASCII record separator), a control char that never appears in a command or
# a word. This keeps a QUOTED separator char - `tr ';'`, `tr '|'`, whose word
# value is exactly ";"/"|" - distinguishable from a real separator, so it is
# NOT mis-split into a new statement. The prefix guarantees no collision: a
# word token can only ever contain \x00 (a substitution placeholder), never
# \x1e. Fails closed regardless - a misread separator would only over-split
# into an untrusted fragment (ask), never merge two statements (which could
# hide a command).
_SEP = "\x1e"
SEP_SEMI = _SEP + ";"
SEP_PIPE = _SEP + "|"
SEP_AND = _SEP + "&&"
SEP_OR = _SEP + "||"

ASSIGN_RE = re.compile(r"^([A-Za-z_][A-Za-z0-9_]*)=")

# Variable names whose assignment can change how the *following* command is
# located (PATH/CDPATH), which code it loads before running (LD_*/DYLD_*),
# how the shell splits/globs its arguments (IFS/GLOBIGNORE), or what runs
# implicitly (BASH_ENV/ENV/PROMPT_COMMAND/PS4, BASH_FUNC_* exported
# functions). An assignment to any of these is NOT stripped as a harmless
# env-set; it fails closed to a real prompt, so e.g. `LD_PRELOAD=./evil.so
# grep x` can never ride in on grep's verb trust. Plain data assignments
# (apps=..., imp=$(...)) are unaffected.
DANGEROUS_ASSIGN_NAMES = {
    "PATH", "CDPATH", "IFS", "GLOBIGNORE", "ENV", "BASH_ENV",
    "SHELLOPTS", "BASHOPTS", "PS4", "PROMPT_COMMAND",
    # An interpreter's own options variable is the same hole as LD_PRELOAD,
    # one level up: it names code to load BEFORE the script runs. NODE_OPTIONS
    # is the sharp one here, because `node scripts/ai.mjs <fn>` is the most
    # granted verb in the repo - so `NODE_OPTIONS="--require /tmp/evil.js"
    # node scripts/ai.mjs <any granted fn>` was auto-approved arbitrary code
    # execution, with the trust coming from the granted function that never
    # got to run first. Found 2026-07-27 while working out why a CPU-profiling
    # command prompted; it did not, and that was the bug.
    #
    # Named explicitly rather than by a "NODE_" prefix on purpose: NODE_ENV=
    # production is an everyday, harmless assignment, and a prefix that
    # prompted on it would push people to write commands the guard can't read
    # at all. The other interpreters are listed for the same reason they would
    # be if they were the main one - being second-choice is not a safety
    # property.
    "NODE_OPTIONS", "NODE_REPL_EXTERNAL_MODULE",
    "PYTHONPATH", "PYTHONSTARTUP", "PYTHONHOME",
    "PERL5OPT", "PERL5LIB", "RUBYOPT", "RUBYLIB",
}
DANGEROUS_ASSIGN_PREFIXES = ("LD_", "DYLD_", "BASH_FUNC_")


# `read` runs nothing: it takes one line from its input and stores it in
# the variables it names. So it is trusted as a verb (2026-11-01), which is
# what makes `... | while read f; do BODY; done` reachable - the body is still
# checked like any other, with `$f` unexpanded, exactly as a
# `for f in $(...)` body already is. Only `-r` is let in, and every name it
# stores into must be a plain variable that is not one of the dangerous names
# below: `read PATH` would change which program the body's next verb runs.
READ_SAFE_FLAGS = {"-r"}
READ_VAR_RE = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")


def is_safe_read(words):
    for w in words[1:]:
        if w in READ_SAFE_FLAGS:
            continue
        if not READ_VAR_RE.match(w) or is_dangerous_assignment_name(w):
            return False
    return True


def is_dangerous_assignment_name(name):
    if name in DANGEROUS_ASSIGN_NAMES:
        return True
    return any(name.startswith(p) for p in DANGEROUS_ASSIGN_PREFIXES)


class Unsupported(Exception):
    """Command doesn't fit the narrow shape this hook parses."""


def _scan_substitution(command, i):
    """Given `command` and an index `i` pointing at the first character
    *inside* a `$(` command substitution, return (inner, end) where `inner`
    is the raw substring between the parentheses and `end` is the index just
    past the matching `)`. Quote-aware (single/double quotes suspend paren
    counting; a backslash escapes the next char) and paren-depth-aware so
    nested `$(...)` / subshells find their true close. Backticks are rejected
    outright - only `$(...)` substitution is ever parsed. Raises Unsupported
    if the substitution is unterminated. The returned `inner` is handed back
    to tokenize's caller for its own recursive is_safe() check - this scanner
    only finds the boundary, it makes no trust decision itself."""
    depth = 1
    quote = None  # None | "'" | '"'
    n = len(command)
    start = i
    while i < n:
        c = command[i]
        if quote == "'":
            if c == "'":
                quote = None
            i += 1
            continue
        if quote == '"':
            if c == "\\" and i + 1 < n:
                i += 2
                continue
            if c == '"':
                quote = None
            elif c == "`":
                raise Unsupported("backtick command substitution")
            i += 1
            continue
        # unquoted
        if c == "'":
            quote = "'"
        elif c == '"':
            quote = '"'
        elif c == "\\":
            i += 2
            continue
        elif c == "`":
            raise Unsupported("backtick command substitution")
        elif c == "(":
            depth += 1
        elif c == ")":
            depth -= 1
            if depth == 0:
                return command[start:i], i + 1
        i += 1
    raise Unsupported("unterminated command substitution")


def _scan_arithmetic(command, i):
    """Given `command` and index `i` pointing at the first character *inside*
    a `$((` arithmetic expansion (i.e. just past both opening parens), return
    (body, end) where `body` is the text between `$((` and its matching `))`
    and `end` is the index just past that closing `))`. Paren-depth- and
    quote-aware, starting at depth 2 for the two opening parens.

    Arithmetic is pure integer math with no side effects, so the caller can
    collapse the whole span to an inert placeholder - BUT only after scanning
    `body` for a nested `$(`/backtick, which WOULD run a command; this scanner
    finds the boundary and makes no trust decision. Raises Unsupported if
    unterminated."""
    depth = 2
    quote = None  # None | "'" | '"'
    n = len(command)
    start = i
    while i < n:
        c = command[i]
        if quote == "'":
            if c == "'":
                quote = None
            i += 1
            continue
        if quote == '"':
            if c == "\\" and i + 1 < n:
                i += 2
                continue
            if c == '"':
                quote = None
            i += 1
            continue
        if c == "'":
            quote = "'"
        elif c == '"':
            quote = '"'
        elif c == "(":
            depth += 1
        elif c == ")":
            depth -= 1
            if depth == 0:
                return command[start:i - 1], i + 1
        i += 1
    raise Unsupported("unterminated arithmetic expansion")


def _arithmetic_is_inert(body):
    """True iff an arithmetic-expansion body is pure math with no embedded
    command execution. A bare `$var`/`${var}` reference is inert, but these
    force a fall-through to Unsupported: a `$(` command substitution or backtick
    (runs a command), and an array subscript `[` (bash re-evaluates a subscript
    as an arithmetic expression, the known indirect-injection vector where a
    variable's value like `a[$(payload)]` executes). Conservative by design - a
    nested arithmetic `$((` also contains `$(` and is refused, and plain array
    math `a[i]` is refused too; both are rare and safe to send to `ask`."""
    return "$(" not in body and "`" not in body and "[" not in body


def _is_network_pseudo_device(path):
    """True for bash's `/dev/tcp/*` and `/dev/udp/*` redirect specials, which
    open a NETWORK connection instead of reading a file - so they are NOT
    equivalent to handing the path to the trusted verb as an argument (a plain
    file open), and must not ride the read-only input-redirect allowance."""
    return path.startswith("/dev/tcp/") or path.startswith("/dev/udp/")


def is_safe_scratchpad_target(path):
    """True iff `path` is a plain, already-normalized path strictly inside
    this project's scratchpad. Rejects anything containing shell
    metacharacters (so a redirect target can't smuggle in `$(...)`,
    backticks, `<`, spaces, quotes, etc.) and anything that isn't
    byte-for-byte its own os.path.normpath (so `../` traversal and
    `//` collapsing can't escape the prefix even though the raw text
    still starts with it)."""
    if not SAFE_SCRATCHPAD_PATH_RE.match(path):
        return False
    if not path.startswith(SCRATCHPAD_PREFIX):
        return False
    if os.path.normpath(path) != path:
        return False
    return True


def is_safe_scripts_temp_target(path):
    """True iff `path` is a plain, already-normalized path strictly inside
    this project's scripts/temp/ throwaway directory - written either as the
    bare relative `scripts/temp/<name>` or as this repo's own absolute path.

    The same three checks as is_safe_scratchpad_target (character allowlist,
    exact prefix, normpath equality), applied to a second directory, and safe
    for the same reason: it hands over no new capability, it only extends to
    the redirect surface a write the Write/Edit tools already hold there
    unconditionally (permissions.allow's `Edit(<repo>/scripts/temp/**)`).
    The directory is gitignored and `scripts_temp_delete` clears it, so a
    file landing here can be lost without anybody minding.

    No .mjs requirement, unlike is_safe_temp_script_path: what a redirect
    leaves here is a command's own output, not a script anything will run.
    """
    if not SAFE_SCRATCHPAD_PATH_RE.match(path):
        return False
    relative = path.startswith(SCRIPTS_TEMP_PREFIX)
    absolute = path.startswith(SCRIPTS_TEMP_PREFIX_ABSOLUTE)
    if not relative and not absolute:
        return False
    if os.path.normpath(path) != path:
        return False
    return True


def load_safe_verbs():
    verbs = set()
    for path in SETTINGS_PATHS:
        try:
            with open(path) as f:
                data = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError, OSError):
            continue
        for rule in data.get("permissions", {}).get("allow", []):
            m = re.match(r"^Bash\((.+):\*\)$", rule)
            if m:
                verbs.add(m.group(1).strip())
    return verbs


def load_safe_exact_commands():
    """Exact Bash allow rules with no trailing ':*' verb wildcard, e.g.
    "Bash(node scripts/r.mjs ai_git)". load_safe_verbs() can't see these - its
    regex only recognizes the "Bash(verb:*)" prefix-wildcard shape - so a
    fully-trusted exact command like this one fails check_simple_commands
    and forces an "ask" the moment it's chained with anything else (e.g.
    "git status && node scripts/r.mjs ai_git"), even though the native
    permission engine already runs it unprompted on its own. Loading these
    separately and matching a simple command's full word sequence against
    them (see check_simple_commands) lets that same already-granted trust
    apply inside a chain too, without widening what's trusted standalone."""
    commands = set()
    for path in SETTINGS_PATHS:
        try:
            with open(path) as f:
                data = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError, OSError):
            continue
        for rule in data.get("permissions", {}).get("allow", []):
            m = re.match(r"^Bash\((.+)\)$", rule)
            if m and not m.group(1).rstrip().endswith(":*"):
                commands.add(m.group(1).strip())
    return commands


LEADING_LITERAL_ASSIGN_RE = re.compile(
    r"(?:^|[;&|\n])[ \t]*([A-Za-z_][A-Za-z0-9_]*)=([A-Za-z0-9_./+@:%-]+)(?=[ \t]|$|[;&|\n])"
)


def _literal_var_map(command):
    """Capture `VAR=<literal path>` assignments (value restricted to a plain
    path charset - no $, quotes, or shell metacharacters) so that a later
    `> $VAR/f` redirect target can be resolved and checked against the
    scratchpad allowance. Safe by construction: resolution only ever ADDS
    recognition - the resolved target must still pass is_safe_scratchpad_target,
    so a non-scratchpad value (like /etc), a value built from `$(...)`, or a
    value the guard misreads all stay blocked, never leaked. Not quote-aware,
    which is fine for the same reason - a spurious capture can't widen what the
    scratchpad check accepts."""
    return {
        m.group(1): m.group(2)
        for m in LEADING_LITERAL_ASSIGN_RE.finditer(command)
    }


VAR_PREFIX_RE = re.compile(r"^\$\{?([A-Za-z_][A-Za-z0-9_]*)\}?(.*)$")

BRACED_VAR_RE = re.compile(r"\{[A-Za-z_][A-Za-z0-9_]*\}")

BRACE_LIST_RE = re.compile(r"\{[A-Za-z0-9_.+/-]*,[A-Za-z0-9_.,+/-]*\}")


def _redirect_target_unquoted(path):
    """A redirect target with its surrounding DOUBLE quotes taken off, so
    `> "$SP/out.txt"` resolves exactly as `> $SP/out.txt` does.

    Quoting a redirect target is the more careful spelling, not the more
    suspicious one - it is what keeps a path with a space in it from being
    split - so the guard should not refuse the careful form and approve the
    careless one. Refusing it was silent, too: a loop writing to a quoted
    "$SP/f.txt" prompted while the identical loop writing to $SP/f.txt did
    not, and nothing in the message said which half was the problem.

    Single quotes are deliberately NOT stripped. Bash performs no expansion
    inside them, so `> '$SP/f.txt'` really does name a file called `$SP/f.txt`
    - resolving it would be reading it as something it is not. It fails the
    plain-path charset afterwards and stays refused, which is correct.

    Nothing here widens what is accepted: the result goes through the same
    variable resolution and the same scratchpad check as before."""
    if len(path) >= 2 and path[0] == '"' and path[-1] == '"':
        return path[1:-1]
    return path


def _resolve_leading_var(path, var_map):
    """If `path` starts with `$VAR` or `${VAR}` for a captured literal VAR,
    substitute its value for that prefix; else return path unchanged. The
    caller re-validates the result against the scratchpad allowance."""
    m = VAR_PREFIX_RE.match(path)
    if m and m.group(1) in var_map:
        return var_map[m.group(1)] + m.group(2)
    return path


def tokenize(command, subst_validator=None, outer_vars=None):
    """Quote-aware tokenizer. Emits word tokens (quotes stripped) and a
    single ';' token for each unquoted ';' or newline. Raises Unsupported
    for any redirection (except the narrow cases below), subshell/group,
    backgrounding, or pipe/&&/|| operator found outside single quotes
    (inside single quotes everything is always literal in POSIX shell).

    A `$(...)` command substitution is parsed rather than rejected when
    `subst_validator` is supplied: its inner command is extracted (see
    _scan_substitution) and passed to subst_validator, which returns True
    only if that inner command is itself entirely made of already-trusted
    verbs. On success the whole `$(...)` collapses to a single
    SUBSTITUTION_PLACEHOLDER character in the current word - so running the
    substitution is trusted exactly as much as running its inner command
    standalone would be, and nothing about the text it *produces* is
    trusted. On failure (or when subst_validator is None) it raises
    Unsupported, the same as any other unparsed construct. Backtick
    substitution is always rejected - only `$(...)` is ever parsed."""
    tokens = []
    word = []
    quote = None  # None | "'" | '"'
    i, n = 0, len(command)
    var_map = dict(outer_vars or {})
    var_map.update(_literal_var_map(command))

    def flush_word():
        if word:
            tokens.append("".join(word))
            word.clear()

    while i < n:
        c = command[i]

        if quote == "'":
            if c == "'":
                quote = None
            else:
                word.append(c)
            i += 1
            continue

        if quote == '"':
            if c == "\\" and i + 1 < n and command[i + 1] in ("$", "`", '"', "\\", "\n"):
                word.append(command[i + 1])
                i += 2
                continue
            if c == '"':
                quote = None
                i += 1
                continue
            if c == "`":
                raise Unsupported("command substitution (backtick) in double quotes")
            if c == "$" and i + 2 < n and command[i + 1] == "(" and command[i + 2] == "(":
                body, end = _scan_arithmetic(command, i + 3)
                if not _arithmetic_is_inert(body):
                    raise Unsupported("command substitution inside arithmetic")
                word.append(SUBSTITUTION_PLACEHOLDER)
                i = end
                continue
            if c == "$" and i + 1 < n and command[i + 1] == "(":
                inner, end = _scan_substitution(command, i + 2)
                if subst_validator is None or not subst_validator(inner):
                    raise Unsupported("command substitution")
                word.append(SUBSTITUTION_PLACEHOLDER)
                i = end
                continue
            word.append(c)
            i += 1
            continue

        # unquoted
        if c == "'":
            quote = "'"
            i += 1
            continue
        if c == '"':
            quote = '"'
            i += 1
            continue
        if c == "\\":
            if i + 1 < n:
                word.append(command[i + 1])
                i += 2
            else:
                i += 1
            continue
        if c == "|":
            if i + 1 < n and command[i + 1] == "|":
                flush_word()
                tokens.append(SEP_OR)
                i += 2
                continue
            flush_word()
            tokens.append(SEP_PIPE)
            i += 1
            continue
        if c == "&":
            if i + 1 < n and command[i + 1] == "&":
                flush_word()
                tokens.append(SEP_AND)
                i += 2
                continue
            raise Unsupported("unsupported operator '&' (backgrounding)")
        if c == ">":
            # Bare ">"/">>"" only mean fd redirection here if the word
            # accumulated since the last boundary is empty (default fd 1)
            # or all-digits (explicit "2>", "1>", ...). Anything else means
            # this '>' is glued onto a real word (e.g. "foo>bar"), which
            # doesn't change the analysis - it's still a fresh redirect at
            # this position with an implied default fd.
            is_fd_prefix = bool(word) and all(ch.isdigit() for ch in word)
            if is_fd_prefix or not word:
                j = i + 1
                if j < n and command[j] == ">":
                    j += 1  # ">>" (append) - equally harmless for these targets
                target_len = 0
                if command[j:j + 2] in ("&1", "&2"):
                    target_len = 2
                else:
                    # A space is allowed before a /dev/null target: `> /dev/null`
                    # and `2> /dev/null` are the same harmless redirect as the
                    # glued `>/dev/null` (bash accepts the space). fd-dup &1/&2
                    # stays glued, matching how bash requires `>&1`.
                    j_dev_null = j
                    while j_dev_null < n and command[j_dev_null] == " ":
                        j_dev_null += 1
                    if command[j_dev_null:j_dev_null + len("/dev/null")] == "/dev/null":
                        j = j_dev_null
                        target_len = len("/dev/null")
                if target_len:
                    end = j + target_len
                    if end >= n or command[end].isspace() or command[end] in (";", "&", "|", "\n"):
                        word.clear()
                        i = end
                        continue
                else:
                    k = j
                    while k < n and command[k] == " ":
                        k += 1
                    path_start = k
                    while k < n and not command[k].isspace() and command[k] not in (";", "&", "|", "\n"):
                        k += 1
                    path = command[path_start:k]
                    path = _redirect_target_unquoted(path)
                    path = _resolve_leading_var(path, var_map)
                    if path and (
                        is_safe_scratchpad_target(path)
                        or is_safe_scripts_temp_target(path)
                    ):
                        word.clear()
                        i = k
                        continue
            raise Unsupported(
                "unsupported operator '>' (redirection, except >/dev/null, "
                "fd dup &1/&2, or a path inside this project's scratchpad "
                "or scripts/temp/)"
            )
        if c == "{" and word and word[-1] == "$":
            # `${NAME}` - the braced spelling of `$NAME`, and the ONLY
            # spelling that can carry a suffix: `${f}_baseline` reads the
            # variable where `$f_baseline` would read a different one. It
            # expands to exactly what `$NAME` expands to, which the tokenizer
            # already treats as ordinary word text, so refusing the braces
            # refused the one form that says what the loop meant - and a loop
            # over a family of function names has no other way to spell it.
            #
            # ONLY the plain name form is accepted. Everything else `${...}`
            # can do is a different feature wearing the same brackets, and
            # some of them run commands: `${f:-$(cmd)}` (default value),
            # `${f@P}` (prompt expansion, which performs substitution),
            # `${!f}` (indirection), `${f//a/b}` (replacement). None of those
            # match, so they fall through to the DANGEROUS_CHARS rejection
            # exactly as before. This mirrors VAR_PREFIX_RE, which already
            # reads `${VAR}` when resolving a redirect target - the tokenizer
            # was rejecting the word before that resolver ever saw it.
            m = BRACED_VAR_RE.match(command, i)
            if m:
                word.append(m.group(0))
                i = m.end()
                continue
        if c == "{":
            # Brace expansion over a comma list - `js/a_{one,two}.mjs` names
            # a chosen few out of a family of sibling files. It is the only
            # way to say that: a glob takes the whole family, and spelling
            # every path out is the same words with the shared prefix
            # repeated, which is what the braces exist to stop.
            #
            # Accepted only when every character between the braces is
            # word-safe and at least one comma is present, so what stands
            # here is provably nothing but text bash will hand back as more
            # words. That single rule excludes the two shapes that matter:
            # `{ ls; }` is a GROUP COMMAND and needs whitespace after the
            # brace and a `;` before the close, neither of which is in the
            # charset; and `{a,$(cmd)}` would smuggle a substitution past a
            # tokenizer that swallowed brace contents whole, so `$` and the
            # backtick are out too. A `..` range carries no comma and stays
            # refused - inert as well, but nothing here has needed one.
            m = BRACE_LIST_RE.match(command, i)
            if m:
                word.append(m.group(0))
                i = m.end()
                continue
        if c == "{" and i + 1 < n and command[i + 1] == "}":
            # Bare '{}' - find's placeholder for the matched path in
            # -exec/-execdir clauses (see is_safe_find_exec). Safe to
            # accept as literal text even here in the general tokenizer:
            # with nothing between the braces there is no brace expansion
            # (that requires a comma-list or '..' range inside) and no
            # valid '{ cmd; }' grouping either (grouping requires
            # whitespace after '{' and a command before the closing '}') -
            # bash itself treats standalone '{}' as literal text. Any
            # other use of '{' or '}' still falls through to the
            # DANGEROUS_CHARS check below and is rejected.
            word.append("{}")
            i += 2
            continue
        if c == "<":
            # Input redirection from a file (`< path`, or `N< path`) is
            # read-only: it feeds an existing file to the command's stdin,
            # which the already-trusted verb could equally read by taking that
            # path as an argument - so any plain-path target is safe and the
            # redirect is simply dropped (like >/dev/null). The target must be
            # a metacharacter-free path (SAFE_SCRATCHPAD_PATH_RE charset) so a
            # `< $(cmd)`/`< \`cmd\`` can't smuggle in command execution. A
            # leading `$VAR` is resolved first, exactly as on the output side -
            # a read is strictly safer than the write that already allows it,
            # and an unresolved `$VAR` still fails the charset and is rejected.
            # Excluded, all still Unsupported: `<<`/`<<<` (heredoc/here-string),
            # `<>` (opens for WRITE too), and `<(` (process substitution - runs
            # a command).
            is_fd_prefix = bool(word) and all(ch.isdigit() for ch in word)
            if (is_fd_prefix or not word) and i + 1 < n and command[i + 1] not in ("<", ">", "("):
                k = i + 1
                while k < n and command[k] == " ":
                    k += 1
                path_start = k
                while k < n and not command[k].isspace() and command[k] not in (";", "&", "|", "\n", "<", ">"):
                    k += 1
                path = command[path_start:k]
                path = _redirect_target_unquoted(path)
                path = _resolve_leading_var(path, var_map)
                if path and SAFE_SCRATCHPAD_PATH_RE.match(path) and not _is_network_pseudo_device(path):
                    word.clear()
                    i = k
                    continue
            raise Unsupported(
                "unsupported operator '<' (input redirection needs a plain "
                "file-path target; <<, <>, <( are not accepted)"
            )
        if c in DANGEROUS_CHARS:
            raise Unsupported(f"unsupported operator {c!r}")
        if c == "$" and i + 2 < n and command[i + 1] == "(" and command[i + 2] == "(":
            body, end = _scan_arithmetic(command, i + 3)
            if not _arithmetic_is_inert(body):
                raise Unsupported("command substitution inside arithmetic")
            word.append(SUBSTITUTION_PLACEHOLDER)
            i = end
            continue
        if c == "$" and i + 1 < n and command[i + 1] == "(":
            inner, end = _scan_substitution(command, i + 2)
            if subst_validator is None or not subst_validator(inner):
                raise Unsupported("command substitution")
            word.append(SUBSTITUTION_PLACEHOLDER)
            i = end
            continue
        if c in (";", "\n"):
            flush_word()
            tokens.append(SEP_SEMI)
            i += 1
            continue
        if c.isspace():
            flush_word()
            i += 1
            continue
        word.append(c)
        i += 1

    if quote is not None:
        raise Unsupported("unterminated quote")
    flush_word()

    collapsed = []
    for t in tokens:
        if t == SEP_SEMI and collapsed and collapsed[-1] == SEP_SEMI:
            continue
        collapsed.append(t)
    while collapsed and collapsed[0] == SEP_SEMI:
        collapsed.pop(0)
    while collapsed and collapsed[-1] == SEP_SEMI:
        collapsed.pop()
    return _system_path_verbs_plain(collapsed)


SEPARATORS = {SEP_SEMI, SEP_PIPE, SEP_AND, SEP_OR}

# Read-only tools an agent sometimes spells by their system path
# (`/usr/bin/grep`). Spelled that way the verb matched no allow rule and the
# human was asked about a plain grep. The path names the same program the
# plain word finds on PATH - if anything a surer one - so the word is
# rewritten to the plain name and every check, deny floors included, then
# judges it exactly as it judges the plain word. Deliberately a short fixed
# list, not "any /usr/bin/X": `/usr/bin/time` is not the shell's `time` (it
# takes `-o FILE`), and the same is true of other builtins with a binary twin.
SYSTEM_PATH_VERBS_PLAIN = {
    "grep", "egrep", "fgrep", "head", "tail", "wc", "sort", "uniq", "cut",
    "tr", "ls", "cat", "diff", "stat", "basename", "dirname", "md5sum",
    "sha256sum",
}
SYSTEM_PATH_VERB_RE = re.compile(r"^/(?:usr/)?bin/([a-z0-9]+)$")
STATEMENT_STARTERS = {"do", "then", "else"}


def _system_path_verbs_plain(tokens):
    """`tokens` with a statement's first word `/usr/bin/<tool>` or
    `/bin/<tool>` rewritten to `<tool>`, for a tool in SYSTEM_PATH_VERBS_PLAIN.
    Only the command word is touched: the same text as an argument is a path
    to a file and stays one."""
    out = []
    for t in tokens:
        starts = not out or out[-1] in SEPARATORS or out[-1] in STATEMENT_STARTERS
        m = SYSTEM_PATH_VERB_RE.match(t) if starts else None
        if m and m.group(1) in SYSTEM_PATH_VERBS_PLAIN:
            t = m.group(1)
        out.append(t)
    return out


def split_statements(tokens):
    """Split on any mix of ';', '|', '&&', '||' - they all carry the same
    verb-allowlist requirement here, so this hook doesn't need to
    distinguish sequencing from piping from conditional chaining."""
    groups, current = [], []
    for t in tokens:
        if t in SEPARATORS:
            groups.append(current)
            current = []
        else:
            current.append(t)
    groups.append(current)
    return groups


def split_blocks(tokens):
    """Split a token sequence into statements on any mix of ';', '|', '&&',
    '||', except that a 'for … done' loop or an 'if … fi' conditional is kept
    together as one statement - including all its internal separators and any
    blocks nested inside it - via opener/closer depth tracking (see
    BLOCK_OPENERS/BLOCK_CLOSERS). Without this a naive split would slice a
    block apart at its first internal ';'. This is what lets a block be
    chained with plain commands via any separator (e.g. 'cd X && for … done')
    and lets blocks nest, while every other control-flow keyword
    (while/until/case/…) is left intact for check_statements to reject as an
    unparsed construct. A block whose closer is missing raises Unsupported.

    A block opener only starts a block when it's the first word of a statement
    (`not current`); an opener keyword appearing mid-statement is treated as a
    plain word, the same posture the previous for-only splitter had."""
    groups, current = [], []
    i, n = 0, len(tokens)
    while i < n:
        t = tokens[i]
        if t in SEPARATORS:
            groups.append(current)
            current = []
            i += 1
            continue
        if t in BLOCK_OPENERS and not current:
            depth, j, closed = 0, i, False
            while j < n:
                keyword = block_keyword(tokens, j)
                if keyword in BLOCK_OPENERS:
                    depth += 1
                elif keyword in BLOCK_CLOSERS:
                    depth -= 1
                    if depth == 0:
                        j += 1
                        closed = True
                        break
                j += 1
            if not closed:
                raise Unsupported("malformed block: missing closer ('done'/'fi')")
            groups.append(tokens[i:j])
            current = []
            i = j
            continue
        current.append(t)
        i += 1
    groups.append(current)
    return groups


TIMEOUT_DURATION_RE = re.compile(r"^\d+(\.\d+)?[smhd]?$")

# node scripts that are subcommand dispatchers (like git): the real operation
# is the *third* word (`node scripts/r.mjs app_shared_dev_build`), not the
# script itself, so a per-subcommand allow rule
# (Bash(node scripts/r.mjs app_shared_dev_build:*)) can only match if verb_of
# carries that third word. Every other node invocation keeps the 2-word verb.
# Imported, not duplicated: dispatcher_scripts.py is GENERATED from
# js/dispatcher_scripts.mjs (the source of truth), and dispatcher_scripts_python_assert
# fails `q` if the two drift. Deliberately an import of a literal rather than a
# runtime JSON read - the deny floor below is keyed on this set, so a read that
# could fail would fail OPEN. A missing module raises here instead, loudly.
from dispatcher_scripts import NODE_DISPATCHER_SCRIPTS

# Also generated, from js/dispatcher_commands_fn_named.mjs; drift fails `q` via
# dispatcher_commands_python_assert. The verb fold reads it to know when the
# function being granted is the fourth word rather than the third.
from dispatcher_commands import DISPATCHER_COMMANDS_FN_NAMED


def dispatcher_script_is(word):
    """True when `word` (the second word of `node <script> <fn>`) names one of
    NODE_DISPATCHER_SCRIPTS, given relative or absolute. Every dispatcher takes
    a function name as its third word, so anything keyed on "which function is
    being run" must accept all of them - keying on one script only would let
    the others route around it."""
    for script in NODE_DISPATCHER_SCRIPTS:
        if word == script or word.endswith("/" + script):
            return True
    return False


def dispatcher_script_canonical(word):
    """The repo-relative spelling of whichever dispatcher script `word` names,
    when `word` is either that spelling already or THIS repo's own absolute
    path to it; otherwise `word` unchanged.

    An allow rule is matched as literal text, so Bash(node scripts/ai.mjs
    <fn>:*) never matched `node /home/j/a/repos/love/scripts/ai.mjs <fn>` - the
    same program running the same function with the same arguments, spelled
    the other way. Every such call fell through to a prompt. Folding the two
    spellings together here is what lets one generated rule cover both,
    instead of generating a second copy of all 500-odd rules.

    Pinned to REPO_ROOT rather than reusing dispatcher_script_is's
    endswith("/" + script): `/anywhere/else/scripts/ai.mjs` is a DIFFERENT
    checkout whose functions are not the ones the human granted. Pinned this
    way the fold is strictly NARROWER than the relative spelling it folds
    onto, which resolves against whatever the working directory happens to
    be and so already names any checkout you care to stand in."""
    for script in NODE_DISPATCHER_SCRIPTS:
        if word == script:
            return script
        if word == os.path.join(REPO_ROOT, script):
            return script
    return word


# The dispatchers Claude runs. Both refuse shorthand (full names only) and
# print lossless JSON; they differ only in that aig.mjs commits what the
# command wrote, under that command's own name. r.mjs/rl.mjs/g.mjs are the
# human's seams. Claude invoking any of the others directly is denied below -
# not because they are unsafe, but so the safety properties of these can't be
# routed around and so every permission rule keeps naming exactly one seam.
# See CLAUDE.md "Two seams".
#
# The set is GENERATED from js/dispatcher_scripts_claude.mjs, because the same
# list decides which allow rules exist; a hand-kept copy here could grant a
# seam this floor refuses, or refuse one the rules claim to grant.
from dispatcher_scripts_claude import AI_DISPATCHER_SCRIPTS


def ai_script_is(word):
    """True when `word` names one of Claude's dispatchers, relative or absolute."""
    return any(
        word == script or word.endswith("/" + script)
        for script in AI_DISPATCHER_SCRIPTS
    )


def scripts_path_is(word):
    """True when `word` is a path into the repo's scripts/ directory (relative
    `scripts/x` or absolute `.../scripts/x`). Used to fence the whole directory
    to ai.mjs; the leading-slash boundary keeps it from matching `myscripts/`."""
    return word.startswith("scripts/") or "/scripts/" in word

# git global options that take NO argument and cannot inject an executable or
# change how a subcommand is resolved - so skipping them before reading the
# subcommand (see verb_of) never widens trust beyond the subcommand's own
# allow rule. Value-taking globals (-c, -C, --exec-path, --git-dir,
# --work-tree, --namespace, --config-env) are deliberately excluded: those
# are the ones that can point the pager/alias/exec-path at an arbitrary
# command, so they must keep falling through to a real prompt.
GIT_SAFE_GLOBAL_FLAGS = {
    "--no-pager", "-P", "--paginate", "-p",
    "--bare", "--no-replace-objects", "--no-optional-locks",
    "--literal-pathspecs", "--glob-pathspecs", "--noglob-pathspecs",
    "--icase-pathspecs",
}


# xargs flags weighed and found not to move anything: they decide only
# WHETHER the command runs on empty input, never which command runs or
# where its arguments land - unlike `-I{}`, which puts input anywhere.
XARGS_WEIGHED_FLAGS = {"-r", "--no-run-if-empty"}


def xargs_wrapper_skip(words):
    """How many leading words `xargs` and its weighed flags occupy, when
    a plain command word follows them; 0 otherwise."""
    if not words or words[0] != "xargs":
        return 0
    i = 1
    while i < len(words):
        if words[i] in XARGS_WEIGHED_FLAGS:
            i += 1
        # `-n N` only splits the input into runs of N arguments each. The same
        # command runs, with the arguments still appended at its end, so it
        # moves nothing - unlike `-I{}`.
        elif re.fullmatch(r"-n[0-9]+", words[i]):
            i += 1
        elif words[i] == "-n" and i + 1 < len(words) and words[i + 1].isdigit():
            i += 2
        else:
            break
    if i < len(words) and not words[i].startswith("-"):
        return i
    return 0


def transparent_wrapper_skip(words):
    """How many leading words a transparent wrapper occupies, or 0 if this
    command doesn't start with one.

    A transparent wrapper runs the rest of the word list as its own command
    and grants no trust of its own, so the inner command is what actually
    needs checking - both verb_of and _strip_command_prefixes look straight
    through it. Each shape is deliberately exact: a flag form fails the
    check and falls through to a real prompt unless the flag is one an
    allowlist has weighed, because a flag can change what actually gets run
    (`xargs -I{}` moves the arguments; `/usr/bin/time -o` writes a file).

    Single source of truth on purpose - these three shapes were previously
    spelled out in both callers, where they could drift apart and silently
    widen one path but not the other."""
    skip = xargs_wrapper_skip(words)
    if skip:
        return skip
    skip = timeout_wrapper_skip(words)
    if skip:
        return skip
    if words[0] == "time" and len(words) >= 2 and not words[1].startswith("-"):
        return 1
    # `setsid` and `nohup` with no flags run exactly the command they are given,
    # with its arguments: they only detach it from this session. So the command
    # underneath is what gets judged, and every floor reads through them too. A
    # flag stays unread, because those change how the command is launched.
    if words[0] in ("setsid", "nohup") and len(words) >= 2 and not words[1].startswith("-"):
        return 1
    # `taskset -c <cpus>` runs exactly the command it is given, with its
    # arguments: it only chooses which processors the command may use. So the
    # command underneath is what gets judged, and every floor reads through it
    # too. Only this one shape: the cpu list has to be digits, commas and dashes,
    # so a miscount lands on a word no rule trusts, and `-p` (which changes a
    # process already running) and every other flag stay unread.
    if (
        words[0] == "taskset"
        and len(words) >= 4
        and words[1] == "-c"
        and re.fullmatch(r"[0-9][0-9,-]*", words[2])
        and not words[3].startswith("-")
    ):
        return 3
    # `!` inverts the exit status of what follows and nothing else - it runs
    # exactly the same command, with the same arguments, reading and writing
    # the same things, and only the number bash reports afterwards differs.
    # So it is transparent in the strictest sense of this list: there is no
    # flag form to exclude, because it takes none. Without it `until ! pgrep
    # -f <name> >/dev/null; do sleep 10; done` prompts while the identical
    # loop without the `!` is approved - and the negated one is the useful
    # spelling, since waiting for a process to FINISH is the common case.
    if words[0] == "!" and len(words) >= 2:
        return 1
    skip = time_wrapper_skip(words)
    if skip:
        return skip
    return 0


# /usr/bin/time's flags, split by whether they can write anywhere. `-f`/
# `--format` only shapes the line it prints to stderr, and `-p`/`-v`/`-q` and
# friends take no argument at all - none can name a file or run anything. The
# excluded ones are exactly the writers: `-o`/`--output` names a file to write
# the report into, and `-a`/`--append` decides how. Those must keep prompting,
# because a wrapper that can write a caller-named file is not transparent -
# `/usr/bin/time -o ~/.bashrc true` is a file write wearing a timer's name.
TIME_SAFE_VALUELESS_FLAGS = {"-p", "--portability", "-v", "--verbose", "-q", "--quiet"}
TIME_SAFE_FORMAT_FLAGS = {"-f", "--format"}


def time_wrapper_skip(words):
    """How many leading words `/usr/bin/time [flags]` occupies, or 0.

    Split out from the bare `time` case above because the shapes differ in
    two ways at once: the binary is spelled as an absolute path, and it is
    almost always carrying `-f "<format>"`, since a format string is the only
    reason to reach for /usr/bin/time over the shell builtin. Both had to be
    accepted together or neither was worth accepting.

    Flags are an explicit allowlist, never "skip anything starting with -",
    for the same reason git's globals are (see GIT_SAFE_GLOBAL_FLAGS): the
    value-taking ones are precisely the dangerous ones. `-f` is allowed with
    its value because a format string is printed, not executed."""
    if words[0] not in ("/usr/bin/time", "/bin/time"):
        return 0
    index = 1
    while index < len(words):
        word = words[index]
        if word in TIME_SAFE_VALUELESS_FLAGS:
            index += 1
            continue
        if word in TIME_SAFE_FORMAT_FLAGS and index + 1 < len(words):
            index += 2
            continue
        if word.startswith("--format="):
            index += 1
            continue
        break
    # A wrapper with nothing left to wrap is not a wrapper, and a next word
    # that is still a flag is one this allowlist did not recognise.
    if index >= len(words) or words[index].startswith("-"):
        return 0
    return index


# timeout's flags, and the reason all of them are on the safe side of the
# line rather than only some. /usr/bin/time had to be split because `-o`
# names a file to write; git had to be split because `-c` can set a pager to
# an arbitrary command. timeout has no member of either kind: every flag it
# takes decides which signal is sent, how long after, whether a second one
# follows, which process group hears it, and what exit status is reported.
# Not one of them names a file, and not one of them changes WHICH command
# runs - the word after the duration is the command in every form. So the
# transparency argument for `timeout -k 5 30 CMD` is exactly the argument for
# `timeout 30 CMD`, and refusing the first while allowing the second refused
# a shape on the strength of a rule ("any flag form") wider than the reason
# given for it ("a flag can change what actually gets run").
#
# It is still an allowlist and not "skip anything starting with -", for the
# reason its two siblings are: an unrecognised flag is one nobody has weighed,
# and the whole point of naming them is that the next one added upstream
# arrives as a prompt rather than as a silent widening.
TIMEOUT_SAFE_VALUELESS_FLAGS = {
    "--preserve-status", "--foreground", "-v", "--verbose",
}
TIMEOUT_SAFE_VALUE_FLAGS = {"-k", "--kill-after", "-s", "--signal"}
TIMEOUT_SAFE_GLUED_FLAGS = ("--kill-after=", "--signal=")


def timeout_wrapper_skip(words):
    """How many leading words `timeout [flags] <duration>` occupies, or 0.

    The duration is the anchor, and it is what makes a parsing mistake here
    fail safe. The skip applies only when a word matching TIMEOUT_DURATION_RE
    sits immediately before the rest of the line, so miscounting the flags
    can only land the verb EARLIER than the real one - on a number or a
    signal name, which no rule trusts - never later. Landing later is the
    dangerous direction and this shape cannot reach it: consuming too much
    leaves a command name where a duration must match, and no command name
    is a duration."""
    if words[0] != "timeout":
        return 0
    index = 1
    while index < len(words):
        word = words[index]
        if word in TIMEOUT_SAFE_VALUELESS_FLAGS:
            index += 1
            continue
        if word in TIMEOUT_SAFE_VALUE_FLAGS and index + 1 < len(words):
            index += 2
            continue
        if word.startswith(TIMEOUT_SAFE_GLUED_FLAGS):
            index += 1
            continue
        break
    # The duration, then at least one word for it to be limiting. A wrapper
    # with nothing left to wrap is not a wrapper.
    if index + 1 >= len(words) or not TIMEOUT_DURATION_RE.match(words[index]):
        return 0
    return index + 1


def verb_of(words):
    skip = transparent_wrapper_skip(words)
    if skip:
        return verb_of(words[skip:])
    if words[0] == "git":
        idx = 1
        # Skip git's value-less global options before reading the subcommand,
        # so `git --no-pager diff` resolves to the already-trusted `git diff`
        # verb (same spirit as the -C skip below). Every flag here takes no
        # argument and cannot inject an executable or redirect how a
        # subcommand is resolved. This is deliberately an explicit allowlist,
        # NOT a blanket "skip anything starting with -": the value-taking
        # globals are exactly the dangerous ones and must keep prompting -
        # `-c <name=value>` can set core.pager/alias.* to an arbitrary command
        # (code execution), and `--exec-path`/`--git-dir`/`--work-tree`/
        # `--namespace`/`--config-env`/`-C` redirect where git runs or what it
        # touches. None of those are skipped here, so a git invocation
        # carrying one still falls through to a real prompt.
        while idx < len(words) and words[idx] in GIT_SAFE_GLOBAL_FLAGS:
            idx += 1
        if idx < len(words) and words[idx] == "-C" and idx + 1 < len(words):
            idx += 2
        return f"git {words[idx]}" if idx < len(words) else words[0]
    if words[0] == "node" and len(words) >= 2:
        # For a dispatcher script, fold the subcommand into the verb (see
        # NODE_DISPATCHER_SCRIPTS) so per-subcommand `:*` rules can match.
        # Only when the third word is an actual subcommand, not a flag: a
        # leading '-' keeps the 2-word verb so a flag can never masquerade as
        # a trusted subcommand. This only ever makes the verb *more* specific,
        # so it can't widen trust - it just enables a narrower allow rule.
        # Recognised via dispatcher_script_is, NOT bare set membership, so an
        # absolute path folds too. Bare membership left `node
        # /abs/path/scripts/r.mjs <fn>` as the 2-word verb `node
        # /abs/path/scripts/r.mjs`, which a `:*` rule on that path would have
        # matched for EVERY function - the opposite of the per-function grant
        # this fold exists to enable.
        if (
            dispatcher_script_is(words[1])
            and len(words) >= 3
            and not words[2].startswith("-")
        ):
            # A handful of commands take the function they act on as their
            # FOURTH word (DISPATCHER_COMMANDS_FN_NAMED). For those the third
            # word is the same for every call, so a 3-word verb collapses them
            # all together and a rule can only grant the command for every
            # function at once - giving back exactly what the per-function
            # grants exist to withhold. Folding one word further is what makes
            # `<command> <fn>` grantable one function at a time.
            # Both spellings of this repo's own dispatcher fold to the
            # relative one, so a rule naming it matches either - see
            # dispatcher_script_canonical.
            script = dispatcher_script_canonical(words[1])
            if (
                words[2] in DISPATCHER_COMMANDS_FN_NAMED
                and len(words) >= 4
                and not words[3].startswith("-")
            ):
                return f"{words[0]} {script} {words[2]} {words[3]}"
            return f"{words[0]} {script} {words[2]}"
        return f"{words[0]} {words[1]}"
    return words[0]


DANGEROUS_FIND_FLAGS = {
    "-ok", "-okdir",
    "-delete", "-fls", "-fprint", "-fprint0", "-fprintf",
}

FIND_EXEC_FLAGS = {"-exec", "-execdir"}

# Flags that hand a *read* verb a file to write. Each of these verbs is in
# permissions.allow because looking at things is harmless; none of them was
# granted so that it could put bytes somewhere. Same reasoning as
# DANGEROUS_FIND_FLAGS above, one verb wider.
WRITING_FLAGS_BY_VERB = {
    "ffprobe": {"-o", "-report"},
}

# uniq's second positional operand is an OUTPUT file (`uniq [OPT]... [INPUT
# [OUTPUT]]`), so it writes without any flag saying so. These are the uniq
# options that take a value, whose value must not be counted as an operand.
UNIQ_VALUE_FLAGS = {
    "-f", "-s", "-w",
    "--skip-fields", "--skip-chars", "--check-chars",
}
# --group and --all-repeated take their value only after `=`, never as the
# next word, so they are deliberately absent above: listed there, `uniq
# --group IN OUT` swallowed IN as a value and OUT was written unprompted.


def is_dangerous_find(words):
    """True iff this is a `find` invocation carrying an action flag that
    executes a command with no visibility into what (-ok/-okdir) or
    deletes/writes files (-delete/-fls/-fprint/-fprint0/-fprintf) - i.e.
    everything find can do beyond read-only querying and the -exec/
    -execdir case handled separately by is_safe_find_exec. `Bash(find:*)`
    in permissions.allow only ever meant "let read-only lookups through
    without a prompt"; without this check, a single unchained command like
    `find / -delete` would auto-approve silently, since verb_of() sees
    only the leading "find" token and that's already in safe_verbs.
    Scanning the token list for these flags (rather than an exact
    allow-shape like is_safe_sed uses) is safe here because, unlike sed's
    e/w which can hide inside arbitrary pattern text, find's action flags
    are always their own separate word once shell-tokenized - the only
    false positive is something like `find . -name -delete`, where
    "-delete" is actually the argument to a preceding flag rather than an
    action in its own right, and that just costs an extra prompt, not a
    missed hole."""
    return words[0] == "find" and any(w in DANGEROUS_FIND_FLAGS for w in words[1:])


# sort's short options that take a value: the rest of the word after one of
# these letters is that value, not more option letters.
SORT_SHORT_VALUE_LETTERS = set("ktST")


# The `VAR=<literal path>` map of the command line being judged, innermost
# last. is_safe pushes it so a check deep inside a statement can resolve
# `$S/out.txt` exactly as a redirect target is resolved; it only ever adds
# recognition, because a resolved path still has to pass the scratchpad check.
_JUDGED_VARS = [{}]


def _output_target_in_scratchpad(target):
    if target is None:
        return False
    path = _resolve_leading_var(_redirect_target_unquoted(target), _JUDGED_VARS[-1])
    return is_safe_scratchpad_target(path)


def sort_writes_output(words):
    """True iff a sort command writes a file outside this project's
    scratchpad, or runs a program. Every spelling GNU sort accepts for its
    output file counts, not just the separate `-o FILE` word: joined
    (`-oFILE`), bundled after other letters (`-uo FILE`), or a long option
    shortened to any unique prefix (`--outp=FILE`, `--o FILE`). Each of those
    was measured auto-approving a write.

    An output file inside the scratchpad is let through, because `sort ... >
    <scratchpad>/f` already is: the same bytes reach the same place either
    way, and `-o` is the only spelling that may name its own input (`sort -u
    -o f f`), which a redirect would empty before sort read it.

    A value-taking letter (`-t o`) ends the bundle, so a separator that
    happens to be `o` is not read as the flag; if that reading is ever
    wrong, the cost is one prompt."""
    rest = words[1:]
    for index, w in enumerate(rest):
        following = rest[index + 1] if index + 1 < len(rest) else None
        if w == "--":
            return False
        if w.startswith("--"):
            name, equals, value = w.partition("=")
            if len(name) > 2 and "--output".startswith(name):
                target = value if equals else following
                if not _output_target_in_scratchpad(target):
                    return True
                continue
            # --compress-program runs a program of the caller's choosing;
            # `--co` is the shortest prefix GNU sort accepts for it.
            if len(name) > 3 and "--compress-program".startswith(name):
                return True
            continue
        if w.startswith("-") and len(w) > 1:
            for position, letter in enumerate(w[1:], start=2):
                if letter == "o":
                    target = w[position:] or following
                    if not _output_target_in_scratchpad(target):
                        return True
                    break
                if letter in SORT_SHORT_VALUE_LETTERS:
                    break
    return False


def printf_sets_dangerous_variable(words):
    """True iff a `printf -v NAME` (or `-vNAME`) stores into a name that a
    plain `NAME=...` assignment would be refused for - PATH, IFS, LD_* and
    the rest. `printf -v PATH /tmp/x; ls` measured auto-approved, and it
    changes which `ls` runs exactly as `PATH=/tmp/x; ls` does. An array
    element (`PATH[0]`) is the same variable."""
    if not words or words[0] != "printf":
        return False
    rest = words[1:]
    for index, w in enumerate(rest):
        if w == "--" or not w.startswith("-v"):
            return False
        name = w[2:] or (rest[index + 1] if index + 1 < len(rest) else "")
        return is_dangerous_assignment_name(name.split("[", 1)[0])
    return False


def is_safe_kill_probe(words):
    """True iff `words` is `kill -0 PID...` with every PID plain digits.
    Signal 0 is never delivered: the kernel only checks the process exists,
    so this is how a wait loop asks whether a job is still running
    (`while kill -0 123; do sleep 30; done`). Any other signal, a negative
    PID (a whole process group) or a job spec (`%1`) is not this shape.
    A leading `!` only flips the answer (`until ! kill -0 123`), so it is
    taken off first, as transparent_wrapper_skip does for named verbs."""
    if words[:1] == ["!"]:
        words = words[1:]
    if len(words) < 3 or words[0] != "kill" or words[1] != "-0":
        return False
    return all(w.isdigit() and w.isascii() for w in words[2:])


LSLOCKS_FLAGS = {
    "-n", "--noheadings", "-u", "--notruncate", "-r", "--raw",
    "-J", "--json", "-b", "--bytes", "-i", "--noinaccessible",
}


def is_safe_colon_noop(words):
    """True iff `words` is a bare `:`, the shell's do-nothing, the same as
    `true` (already allowed). Only bare: words after it are still expanded,
    so `: ${x:=y}` assigns, and that is left to ask."""
    return words == [":"]


LOGINCTL_LIST_SUBCOMMANDS = {"list-sessions", "list-users", "list-seats"}
LOGINCTL_LIST_FLAGS = {"--no-legend", "--no-pager"}


def is_safe_loginctl_list(words):
    """True iff `words` is `loginctl list-sessions|list-users|list-seats`
    with only display flags. Those only print who is logged in; the
    subcommands that end sessions or kill processes are other words, and
    any other flag is refused rather than weighed."""
    if words[:1] != ["loginctl"] or len(words) < 2:
        return False
    if words[1] not in LOGINCTL_LIST_SUBCOMMANDS:
        return False
    return all(w in LOGINCTL_LIST_FLAGS for w in words[2:])


SYSTEMCTL_LIST_SUBCOMMANDS = {
    "list-timers", "list-units", "list-unit-files", "list-sockets",
}
SYSTEMCTL_LIST_FLAGS = {"--all", "-a", "--no-pager", "--no-legend", "--plain"}


def is_safe_systemctl_list(words):
    """True iff `words` is `systemctl [--user] list-timers|list-units|
    list-unit-files|list-sockets` with only display flags. Those only print;
    start, stop, enable and the rest are other words, and any other flag or
    a unit pattern is refused rather than weighed."""
    if words[:1] != ["systemctl"]:
        return False
    rest = words[1:]
    if rest[:1] == ["--user"]:
        rest = rest[1:]
    if not rest or rest[0] not in SYSTEMCTL_LIST_SUBCOMMANDS:
        return False
    return all(w in SYSTEMCTL_LIST_FLAGS for w in rest[1:])


def is_safe_gzip_stdout(words):
    """True iff `words` is `gzip` writing to standard output only: -c (or
    --stdout / --to-stdout) is required, so no file is created or replaced,
    and only level, decompress and no-name flags may join it. At least one
    file must be named. Any other flag (-r, -f, -k, -S …) is refused rather
    than weighed; a redirect is judged on its own elsewhere."""
    if words[:1] != ["gzip"]:
        return False
    stdout = False
    files = 0
    for w in words[1:]:
        if w in ("--stdout", "--to-stdout"):
            stdout = True
        elif w in ("--best", "--fast", "--decompress", "--no-name"):
            pass
        elif re.fullmatch(r"-[cdn1-9]+", w):
            if "c" in w:
                stdout = True
        elif w.startswith("-"):
            return False
        else:
            files += 1
    return stdout and files > 0


def is_safe_zcat(words):
    """True iff `words` is `zcat` with only the flags `is_safe_gzip_stdout`
    accepts. zcat is `gzip -cd`, so it always writes to standard output and
    never creates or replaces a file; it is judged as exactly that."""
    return words[:1] == ["zcat"] and is_safe_gzip_stdout(["gzip", "-cd"] + words[1:])


BC_SAFE_FLAGS = {"-l", "-q", "-lq", "-ql", "--mathlib", "--quiet"}


def is_safe_bc_stdin(words):
    """True iff `words` is `bc` reading its sums from standard input (the
    `paste -sd+ | bc` total). GNU bc has no shell escape and no file write -
    unlike dc, whose `!` runs a command, so only the word `bc` matches. No file
    argument is accepted: the sums arrive through the pipe, and anything else
    is weighed rather than assumed."""
    return words[:1] == ["bc"] and all(w in BC_SAFE_FLAGS for w in words[1:])


def is_safe_wrangler_whoami(words):
    """True iff `words` is exactly `npx wrangler whoami`: it prints which
    Cloudflare account wrangler is signed in as, and changes nothing there.
    Only this one word is matched - every other wrangler subcommand can deploy,
    delete or run SQL against a live database, so `npx wrangler` as a whole
    stays the human's call. The repo has wrangler installed, so npx runs that
    copy rather than fetching one."""
    return words == ["npx", "wrangler", "whoami"]


def is_safe_node_version(words):
    """True iff `words` is exactly `node -v` or `node --version`: it prints
    the version and runs no script. Only these two spellings are matched;
    any other node line is judged elsewhere, raw `node -e` most of all."""
    return words in (["node", "-v"], ["node", "--version"])


def is_safe_lslocks(words):
    """True iff `words` is `lslocks` with only display flags, or `-p PID`.
    It prints the table of file locks the kernel keeps (what `cat
    /proc/locks` already shows unasked) and has no flag that writes."""
    if words[:1] != ["lslocks"]:
        return False
    rest = words[1:]
    while rest:
        if rest[0] in LSLOCKS_FLAGS:
            rest = rest[1:]
        elif rest[0] == "-p" and len(rest) >= 2 and rest[1].isdigit() and rest[1].isascii():
            rest = rest[2:]
        else:
            return False
    return True


PSTREE_FLAG_RE = re.compile(r"^-[aAcglnpsStuUZ]+$")


def is_safe_pstree(words):
    """True iff `words` is `pstree` with only display flags and at most one
    process number. It prints the same process table `ps` (already allowed)
    reads from /proc, drawn as a tree, and has no flag that writes or runs
    anything. Flags taking a value (-C, -H, -N) stay unread."""
    if words[:1] != ["pstree"]:
        return False
    pids = 0
    for word in words[1:]:
        if PSTREE_FLAG_RE.fullmatch(word):
            continue
        if word.isdigit() and word.isascii():
            pids += 1
            continue
        return False
    return pids <= 1


def is_safe_fuser_list(words):
    """True iff `words` is `fuser` naming files, with only `-v`/`-u`/`-a`.
    That form only prints which processes have the files open. `-k` kills
    them, `-i` asks to, and `-SIGNAL` picks the signal - none of those, nor
    any other flag, is let in."""
    if words[:1] != ["fuser"] or len(words) < 2:
        return False
    flags = [w for w in words[1:] if w.startswith("-")]
    paths = [w for w in words[1:] if not w.startswith("-")]
    return bool(paths) and all(f in ("-v", "-u", "-a") for f in flags)


def is_safe_crontab_list(words):
    """True iff `words` is exactly `crontab -l`. It only prints this user's
    table - what the granted `crontab_list` already prints unasked - while
    every other form (a file argument, `-r`, `-e`, `-u`) replaces, removes or
    edits it, so nothing but the two exact words passes."""
    return words == ["crontab", "-l"]


def git_writes_or_runs(words):
    """True iff a git command carries a flag that writes a file or runs a
    program, whatever its subcommand. The allowed readers (diff, log, show)
    take `--output=FILE`, which writes the diff there instead of printing
    it, and `git grep -O<program>` / `--open-files-in-pager` runs a program
    of the caller's choosing - all four were measured auto-approving. Git
    accepts a long option shortened to any unique prefix (`--outp`), so a
    prefix counts; `--output-indicator-new` and the like are not prefixes of
    `--output` and stay readers. Only words before `--` are options. A false
    positive costs one prompt."""
    subcommand = None
    for index, w in enumerate(words[1:], start=1):
        if words[index - 1] in ("-C", "-c") and subcommand is None:
            continue
        if w == "--":
            return False
        # A word that opens with a variable or a `$(...)` is spelled at run
        # time, so it may arrive as `--output=FILE`; before `--` git would
        # read it as an option. A loop over literal words is expanded before
        # this check, so only a list nobody can read here lands on this.
        if w.startswith("$") or w.startswith(SUBSTITUTION_PLACEHOLDER):
            return True
        if w.startswith("--"):
            name = w.split("=", 1)[0]
            if len(name) >= 4 and "--output".startswith(name):
                return True
            if len(name) >= 4 and "--open-files-in-pager".startswith(name):
                return True
            # ls-remote runs the program it is told is the far end's
            # upload-pack - on a local path, right here (measured).
            if len(name) >= 4 and "--upload-pack".startswith(name):
                return True
            if subcommand == "ls-remote" and len(name) >= 4 and "--exec".startswith(name):
                return True
            continue
        if w.startswith("-") and len(w) > 1:
            if subcommand == "grep" and "O" in w[1:]:
                return True
            if subcommand == "ls-remote" and "u" in w[1:]:
                return True
            continue
        if subcommand is None:
            subcommand = w
    return False


def is_writing_read_verb(words):
    """True iff this is one of the read-only verbs in permissions.allow being
    asked to WRITE a file - `sort -o FILE`, `ffprobe -o FILE`, or `uniq INPUT
    OUTPUT`. This is is_dangerous_find's rationale generalized past find: a
    verb is on the allow list because looking is harmless, verb_of() sees only
    the leading token, and so a single unchained `sort -o .claude/settings.json
    x` auto-approves a write to the file that decides what auto-approves.
    Redirection is already caught (it makes the command unparsed content that
    can't inherit the verb's trust); these write with no redirection at all, so
    nothing stood in their way.

    Not exhaustive by construction, and it doesn't need to be: this is a floor
    under specific measured holes, not a claim that every other trusted verb is
    incapable of writing. Add a verb here the moment one is found.

    A false positive costs one prompt and nothing else - the same trade
    is_dangerous_find already accepts for `find . -name -delete`."""
    verb = words[0]
    if verb == "sort" and sort_writes_output(words):
        return True
    if verb == "git" and git_writes_or_runs(words):
        return True
    # `node --check FILE` only parses, but node runs every `-r`/`--import`
    # preload before checking (measured), so any further flag may run code.
    if verb == "node" and len(words) > 1 and words[1] in ("--check", "-c"):
        if any(w.startswith("-") for w in words[2:]):
            return True
    flags = WRITING_FLAGS_BY_VERB.get(verb)
    if flags:
        for w in words[1:]:
            if w in flags or w.split("=", 1)[0] in flags:
                return True
    if verb == "uniq":
        operands = []
        skip = False
        for w in words[1:]:
            if skip:
                skip = False
                continue
            if w.split("=", 1)[0] in UNIQ_VALUE_FLAGS:
                skip = "=" not in w
                continue
            if w.startswith("-") and w != "-":
                continue
            operands.append(w)
        if len(operands) >= 2:
            return True
    return False


def is_safe_find_exec(words, safe_verbs):
    """See module docstring for the full rationale. Requires exactly one
    -exec/-execdir in `words`, no other DANGEROUS_FIND_FLAGS before it, a
    literal '{}' in its clause, and the clause to run to the end of
    `words` - a '+' terminator is only accepted as the literal last word,
    immediately after '{}' (matching find's own syntax rule for that
    form); a '+' appearing anywhere else is rejected outright rather than
    falling through to the no-'+' branch below, since that would let
    further chained flags/actions after it (`find X -exec cat {} +
    -delete`) ride in unexamined. With no '+' at all, a trailing ';'
    terminator (from `\\;` or `';'`, which now survives as its own literal
    ';' token since the separator-sentinel change) is accepted and dropped
    only when it immediately follows '{}'; after that '{}' must be the
    literal last word, so anything else trailing '{}' isn't legitimate
    -exec syntax this function can vouch for. The remaining words' own verb (via verb_of, so 'git
    status' style multi-word verbs still work) must be in safe_verbs -
    only plain verb-list trust applies here, not the exact-shape
    exceptions (is_safe_sed etc.), the same posture xargs' target command
    already has."""
    if words[0] != "find":
        return False
    exec_positions = [i for i, w in enumerate(words) if w in FIND_EXEC_FLAGS]
    if len(exec_positions) != 1:
        return False
    idx = exec_positions[0]
    if any(w in DANGEROUS_FIND_FLAGS for w in words[1:idx]):
        return False
    exec_words = words[idx + 1:]
    if not exec_words or "{}" not in exec_words:
        return False
    if "+" in exec_words:
        if exec_words[-1] != "+" or exec_words[-2] != "{}":
            return False
        exec_words = exec_words[:-2]
    else:
        # find's -exec terminator ';' (written `\;` or `';'`) now survives as
        # its own literal ';' word token (the separator-sentinel change means a
        # quoted/escaped ';' is no longer mis-classified as a statement
        # separator). Accept and drop it, but only immediately after '{}' -
        # find's own syntax rule - so nothing else can trail the clause
        # unexamined.
        if exec_words[-1] == ";":
            if len(exec_words) < 2 or exec_words[-2] != "{}":
                return False
            exec_words = exec_words[:-1]
        if exec_words[-1] != "{}":
            return False
        exec_words = [w for w in exec_words if w != "{}"]
    if not exec_words:
        return False
    return verb_of(exec_words) in safe_verbs


def is_safe_claude_temp_path(path):
    """True iff `path` is a plain, already-normalized path strictly inside
    one of CLAUDE_TEMP_RM_PREFIXES. Same checks as
    is_safe_scratchpad_target (character allowlist, prefix match,
    normpath-equality to block '../' traversal and '//' collapsing), just
    against a small set of prefixes instead of one."""
    if not SAFE_SCRATCHPAD_PATH_RE.match(path):
        return False
    if not any(path.startswith(prefix) for prefix in CLAUDE_TEMP_RM_PREFIXES):
        return False
    if os.path.normpath(path) != path:
        return False
    return True


RM_SAFE_FLAG_CHARS = set("vf")


def is_safe_claude_temp_rm(words):
    """Exact-shape exception for `rm`, mirroring is_safe_sed's posture:
    file-only removal (no -r/-R/--recursive, no -d, no long options at
    all) where every non-flag argument resolves to a path strictly inside
    a Claude-owned /tmp directory (see CLAUDE_TEMP_RM_PREFIXES) - the
    per-repo scratchpad and this hook's own lock-coordination sentinel
    dirs (.claude/hooks/lock_claude_acquire.mjs et al). Unqualified `rm`
    is deliberately never a blanket-trusted verb elsewhere in this file;
    this narrows that to "single files, inside a directory nothing but
    Claude Code tooling ever writes to" rather than widening it generally.

    Flags are checked one token at a time against RM_SAFE_FLAG_CHARS
    ('v', 'f' only, in any combination, e.g. '-v', '-f', '-vf') - any
    long option ('--force', '--recursive', ...) or any short flag
    carrying a character outside {v, f} (notably 'r'/'R' for recursion,
    or 'd' which removes empty directories) fails closed rather than
    being enumerated as a blacklist, so a flag this list didn't
    anticipate can't slip a wider capability through. At least one
    non-flag argument is required, and every one of them must pass
    is_safe_claude_temp_path - so `rm -rf /` or `rm -v /etc/passwd`
    both fail (wrong flag / wrong path) and fall through to a real
    prompt like any other unrecognized `rm` invocation."""
    if not words or words[0] != "rm":
        return False
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(c not in RM_SAFE_FLAG_CHARS for c in flag_chars):
                return False
            continue
        paths.append(word)
    if not paths:
        return False
    return all(is_safe_claude_temp_path(p) for p in paths)


MKDIR_SAFE_FLAG_CHARS = set("pv")


def is_safe_claude_temp_mkdir(words):
    """Exact-shape exception for `mkdir`, same posture as
    is_safe_claude_temp_rm: every non-flag argument must resolve to a path
    strictly inside a Claude-owned /tmp directory
    (CLAUDE_TEMP_RM_PREFIXES). Flags are checked a token at a time against
    MKDIR_SAFE_FLAG_CHARS ('p', 'v' only) and any long option fails closed,
    so an unanticipated flag can't widen this - notably `-m <mode>`, which
    takes a value and would let a permission mode ride along.

    Creating a directory writes no file content and destroys nothing, so
    this is the mildest of the scratchpad exceptions - but `mkdir` is still
    never a blanket-trusted verb, because outside the scratchpad it can
    litter arbitrary paths (and `mkdir -p /a/b/c` silently creates a whole
    chain). Trust is earned by the path, exactly as for rm.

    Why this exists: `Bash(mkdir -p /tmp/claude-<uid>/<repo>/:*)` sat in
    permissions.allow but could never match, because verb_of() returns only
    words[0] ('mkdir') for a non-git/non-node command - so the multi-word
    verb the rule names is not a key any lookup ever produces, and every
    scratchpad mkdir prompted anyway."""
    if not words or words[0] != "mkdir":
        return False
    # The one folder outside the scratchpad: drafts go there, it is gitignored,
    # and `scripts_temp_delete` can leave it missing. Only this exact spelling.
    if words == ["mkdir", "-p", "scripts/temp"]:
        return True
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(
                c not in MKDIR_SAFE_FLAG_CHARS for c in flag_chars
            ):
                return False
            continue
        paths.append(word)
    if not paths:
        return False
    return all(is_safe_claude_temp_path(p) for p in paths)


MV_SAFE_FLAG_CHARS = set("vfn")


def is_safe_claude_temp_mv(words):
    """Exact-shape exception for `mv`, same posture as
    is_safe_claude_temp_rm - with the extra requirement that there be at
    least TWO non-flag arguments and that EVERY one of them (sources and
    destination alike) sit strictly inside a Claude-owned /tmp directory.
    That two-sided check is the whole point: a one-sided version would let
    `mv <scratchpad file> /etc/cron.d/x` plant a file anywhere, or
    `mv /home/j/a/repos/love/js/bible.mjs <scratchpad>` quietly remove real
    source from the repo. Requiring both ends keeps the move contained to
    a directory nothing but Claude Code tooling writes to.

    Flags are checked a token at a time against MV_SAFE_FLAG_CHARS ('v',
    'f', 'n') and any long option fails closed - notably `-t <dir>`, which
    takes the destination as a flag value and would move the destination
    out of the positional list this function checks.

    Same origin as is_safe_claude_temp_mkdir: the
    `Bash(mv /tmp/claude-<uid>/<repo>/:*)` rule was unreachable through
    verb_of, so scratchpad moves prompted despite the rule."""
    if not words or words[0] != "mv":
        return False
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(c not in MV_SAFE_FLAG_CHARS for c in flag_chars):
                return False
            continue
        paths.append(word)
    if len(paths) < 2:
        return False
    if all(is_safe_claude_temp_path(p) for p in paths[:-1]) and is_safe_scripts_temp_mv_target(paths[-1]):
        return True
    # One scripts/temp file onto another: a sandboxed script can only write
    # through `>`, and `>` empties its own input first, so every in-place round
    # writes `<name>_new` and moves it back - asked four times by 2026-12-19.
    # The human approved letting it through. Both ends hold the same rule, so
    # nothing leaves the folder and nothing outside it is brought in.
    if len(paths) == 2 and all(is_safe_scripts_temp_mv_target(p) for p in paths):
        return True
    return all(is_safe_claude_temp_path(p) for p in paths)


def is_safe_scripts_temp_mv_target(path):
    """A scratchpad file moved into scripts/temp: that folder is gitignored
    and Write/Edit on it are already allow-listed, so a file landing there
    is one Claude could have written anyway. Only a direct child, spelled
    relative and plain, and never one that already is a folder or a link -
    `mv` into either would carry the file wherever it points. The absolute
    spelling of this repo's own scripts/temp is taken as its relative tail."""
    if path.startswith(SCRIPTS_TEMP_PREFIX_ABSOLUTE):
        path = SCRIPTS_TEMP_PREFIX + path[len(SCRIPTS_TEMP_PREFIX_ABSOLUTE):]
    if not SAFE_TEMP_SCRIPT_PATH_RE.match(path) or os.path.normpath(path) != path:
        return False
    if not path.startswith(SCRIPTS_TEMP_PREFIX) or "/" in path[len(SCRIPTS_TEMP_PREFIX):]:
        return False
    full = os.path.join(REPO_ROOT, path)
    return not os.path.islink(full) and not os.path.isdir(full)


GLOSS_WRITE_FILE_RE = re.compile(
    r"^(/home/j/a/user/storage/gloss_write/[A-Za-z0-9_]+/)[A-Za-z0-9_,.-]+\.json$"
)


def is_safe_gloss_write_mv(words):
    """`mv <file> <file>` renaming one hand-off file inside one store's folder
    of /home/j/a/user/storage/gloss_write, with no flags.

    Authors keep guessing a hand-off file's name (a comma where the name has a
    dash), and the correct repair is to rename it. The file tools already
    write anywhere in this folder unasked, so a rename inside it reaches
    nothing they could not, and the prompt it cost guarded nothing.

    Both paths must be whole and in the SAME store, because a file moved
    between stores would file one language's words under another. Slashes and
    glob characters are outside the name's characters, so a name cannot walk
    out of the folder or expand to something unseen. Exactly two words: `-t`
    would carry the destination in a flag, and a third word makes the last one
    a folder."""
    if len(words) != 3 or words[0] != "mv":
        return False
    source = GLOSS_WRITE_FILE_RE.match(words[1])
    destination = GLOSS_WRITE_FILE_RE.match(words[2])
    if not source or not destination:
        return False
    return source.group(1) == destination.group(1)


CP_SAFE_FLAG_CHARS = set("vfnrR")


def is_safe_claude_temp_cp(words):
    """Exact-shape exception for `cp`, the sibling of is_safe_claude_temp_mv
    and held to the same two-sided rule: at least TWO non-flag arguments,
    and EVERY one of them (sources and destination alike) strictly inside a
    Claude-owned /tmp directory.

    Both ends are required for a reason `mv`'s docstring only half covers.
    For `mv` the danger of a one-sided check is symmetric - either end loose
    lets a file be planted anywhere or quietly taken out of the repo. For
    `cp` the destination-only version looks safe (the write lands nowhere
    but Claude's own temp dir) and is not: it would let ANY readable file on
    the machine be staged into a directory this hook then reads freely, so a
    verb that writes only to the scratchpad becomes a way around every
    read-side prompt on paths outside the repo. The source end carries the
    trust here, not just the destination.

    `-r`/`-R` are permitted where is_safe_claude_temp_rm refuses them,
    because recursion changes nothing once both ends are already contained -
    a recursive copy inside the scratchpad can still only write inside the
    scratchpad, whereas a recursive DELETE is what turns one wrong path into
    many. Remaining flags are checked a token at a time against
    CP_SAFE_FLAG_CHARS ('v', 'f', 'n', 'r', 'R') and any long option fails
    closed - notably `-t <dir>` and `--parents`, which move or rewrite the
    destination outside the positional list this function checks.

    Known residual, deliberately not chased: `cp` dereferences a symlink in
    the source, so a scratchpad symlink pointing outside would copy the
    target's contents in. Planting one needs `ln`, which is not a trusted
    verb and prompts on its own."""
    if not words or words[0] != "cp":
        return False
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(c not in CP_SAFE_FLAG_CHARS for c in flag_chars):
                return False
            continue
        paths.append(word)
    if len(paths) < 2:
        return False
    return all(is_safe_claude_temp_path(p) for p in paths)


VERIFY_HTML_DIR = os.path.join(REPO_ROOT, "web", "public") + os.sep
VERIFY_HTML_BASENAME_RE = re.compile(r"^tmp_verify_[A-Za-z0-9_-]+\.html$")


def is_safe_verify_html_path(path):
    """True iff `path` is a plain, already-normalized absolute path to a
    `tmp_verify_<name>.html` scratch file directly inside this repo's
    `web/public/` directory. Same character-allowlist + normpath-equality
    checks as is_safe_scratchpad_target/is_safe_claude_temp_path, plus a
    basename pattern so this can't be widened to any file under web/public/."""
    if not SAFE_SCRATCHPAD_PATH_RE.match(path):
        return False
    if not path.startswith(VERIFY_HTML_DIR):
        return False
    if os.path.normpath(path) != path:
        return False
    basename = os.path.basename(path)
    # Must be a direct child of web/public/, not some/subdir/tmp_verify_x.html -
    # startswith(VERIFY_HTML_DIR) alone doesn't rule out subdirectories.
    if os.path.join(VERIFY_HTML_DIR, basename) != path:
        return False
    return bool(VERIFY_HTML_BASENAME_RE.match(basename))


def is_safe_verify_html_rm(words):
    """Exact-shape exception for `rm`, sibling of is_safe_claude_temp_rm:
    file-only removal (same 'v'/'f'-only flag restriction) where every
    argument passes is_safe_verify_html_path. See module docstring for why
    these files exist under web/public/ instead of the real scratchpad."""
    if not words or words[0] != "rm":
        return False
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(c not in RM_SAFE_FLAG_CHARS for c in flag_chars):
                return False
            continue
        paths.append(word)
    if not paths:
        return False
    return all(is_safe_verify_html_path(p) for p in paths)


SCRIPTS_TEMP_DIR = os.path.join(REPO_ROOT, "scripts", "temp") + os.sep


SCRIPTS_TEMP_RELATIVE_DIR = os.path.join("scripts", "temp") + os.sep

# One plain name inside scripts/temp, glob characters allowed. The shell's
# own rule is what makes this safe rather than a guess about what the pattern
# matches: a glob with no '/' in it expands only within the one directory it
# sits in, so every file this can name is already inside scripts/temp - the
# same set the literal form was confined to. '/' is deliberately absent from
# the class, which is simultaneously what blocks scripts/temp/nested/x and
# what stops a pattern reaching out of the directory.
SAFE_TEMP_BASENAME_RE = re.compile(r"^[A-Za-z0-9_.*?\[\]-]+$")

GLOB_CHARS = "*?["


def safe_temp_basename_is(basename):
    """True iff `basename` is one name inside scripts/temp that no shell can
    expand outside it.

    Two refusals on top of the character class, both closing near-misses
    rather than real holes - `rm` itself declines to remove `.`/`..` and
    declines a directory without -r, so neither reached a deletion. They are
    refused here anyway, because the property this function is supposed to
    guarantee should be true on its own terms and not by leaning on what the
    command it is guarding happens to do next:

    - A pattern must not begin with '.'. The one exception to "globs never
      match '.' or '..'" is a pattern that starts with a dot itself, so `.*`
      and `..*` both name the PARENT directory. A literal dotfile is still
      fine; only a pattern is refused.
    - '**' is refused, so "direct child only" stays literally true. Under
      globstar `scripts/temp/**` descends into subdirectories - harmless,
      since everything down there is equally disposable, but it would quietly
      make the stated invariant false, and an invariant nobody can trust is
      worse than a narrower rule."""
    if not SAFE_TEMP_BASENAME_RE.match(basename):
        return False
    globbed = any(c in basename for c in GLOB_CHARS)
    if globbed and basename.startswith("."):
        return False
    if "**" in basename:
        return False
    return True


def is_safe_scripts_temp_path(path):
    """True iff `path` is a plain, already-normalized path to a file directly
    inside a `scripts/temp/` throwaway directory - written either as this
    repo's own absolute path or as the bare relative `scripts/temp/<file>`.
    Same character-allowlist + normpath-equality checks as
    is_safe_verify_html_path (blocking '../' traversal and '//' collapsing),
    plus a direct-child check so this can't reach a nested subdirectory.
    Unlike is_safe_verify_html_path there's no basename pattern: scripts/temp/
    is gitignored and holds nothing but disposable scratch files, so the
    directory confinement is itself the whole safety boundary.

    The relative spelling is accepted because it is the one a command run
    from a repo root actually uses, and requiring the absolute form bought no
    safety - it only bought a prompt. What the relative form gives up is
    knowing WHICH repo's scripts/temp is meant, since it resolves against the
    working directory; that is worth nothing here, because scripts/temp is
    gitignored scratch space in every repo by convention, so any directory
    this can name holds only disposable files. What it does NOT give up is
    the confinement: normpath equality still refuses `scripts/temp/../../x`,
    and the direct-child check still refuses a nested subdirectory."""
    if os.path.normpath(path) != path:
        return False
    if path.startswith(SCRIPTS_TEMP_DIR):
        directory = SCRIPTS_TEMP_DIR
    elif path.startswith(SCRIPTS_TEMP_RELATIVE_DIR):
        directory = SCRIPTS_TEMP_RELATIVE_DIR
    else:
        return False
    # Everything after the fixed directory prefix must be one plain name.
    # Checking the remainder rather than the whole path is what lets the
    # basename carry glob characters while the prefix stays literal - and it
    # is also the direct-child check, since a '/' is not in the class, so
    # scripts/temp/nested/x.mjs fails here rather than needing a separate
    # test. The prefix itself is a constant, never caller text.
    basename = path[len(directory):]
    return safe_temp_basename_is(basename)


def is_safe_scripts_temp_rm(words):
    """Exact-shape exception for `rm`, sibling of is_safe_verify_html_rm:
    file-only removal (same 'v'/'f'-only flag restriction) where every
    argument passes is_safe_scripts_temp_path. Cleans up the disposable
    one-off scripts that live under scripts/temp/."""
    if not words or words[0] != "rm":
        return False
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(c not in RM_SAFE_FLAG_CHARS for c in flag_chars):
                return False
            continue
        paths.append(word)
    if not paths:
        return False
    return all(is_safe_scripts_temp_path(p) for p in paths)


SCRIPTS_TEMP_CP_SAFE_FLAG_CHARS = set("vfn")


def is_safe_scripts_temp_cp(words):
    """Exact-shape exception for `cp` where EVERY path - sources and
    destination alike - passes is_safe_scripts_temp_path. Both ends are
    held for the reason is_safe_claude_temp_cp gives: a loose source would
    stage any file on the machine into a folder the sandbox then reads. With
    both ends inside scripts/temp the copy reads a file the agent could
    already read and writes one the Write tool could already write, so it
    adds no reach. No -r/-R (the path check allows files only) and no long
    options (`-t`, `--parents` move the destination outside what is checked).
    Same symlink residual as is_safe_claude_temp_cp: planting one needs `ln`,
    which prompts on its own."""
    if not words or words[0] != "cp":
        return False
    paths = []
    for word in words[1:]:
        if word.startswith("-"):
            flag_chars = word[1:]
            if not flag_chars or any(c not in SCRIPTS_TEMP_CP_SAFE_FLAG_CHARS for c in flag_chars):
                return False
            continue
        paths.append(word)
    if len(paths) < 2:
        return False
    return all(is_safe_scripts_temp_path(p) for p in paths)


BWRAP_VENV_RE = re.compile(r"^/home/j/a/user/venv_[A-Za-z0-9_]+$")
BWRAP_PYTHON_RE = re.compile(r"^(?:/home/j/a/user/venv_[A-Za-z0-9_]+/bin/python3?|/usr/bin/python3)$")
BWRAP_SYMLINKS = {("usr/bin", "/bin"), ("usr/lib", "/lib"), ("usr/lib64", "/lib64")}
BWRAP_FIXED_PAIRS = {("--proc", "/proc"), ("--dev", "/dev"), ("--tmpfs", "/tmp")}
BWRAP_STORAGE_DIR = "/home/j/a/user/storage"


def is_bwrap_read_mount(path):
    return (
        path in ("/usr", REPO_ROOT.rstrip("/"), BWRAP_STORAGE_DIR)
        or bool(BWRAP_VENV_RE.match(path))
    )


def is_safe_bwrap_python(words):
    """Python's counterpart to the sandboxed node template. Node has
    `--permission` to refuse writes and child processes; Python has no such
    switch, and `unshare --net` alone leaves it free to write any file. So
    the sandbox is bwrap, held to a fixed vocabulary that can only build a
    read-only, network-less world:
      --ro-bind P P   P is /usr, this repo, a /home/j/a/user/venv_* folder,
                      or the storage folder - never a writable --bind, and
                      never the home folder, so secrets there stay unseen;
      --symlink       only the merged-/usr links /bin /lib /lib64;
      --proc /proc, --dev /dev, --tmpfs /tmp (scratch that dies with it);
      --unshare-all   REQUIRED - it is what takes the network away;
      --die-with-parent, --chdir DIR (DIR inside this repo).
    After `--`: a venv python or /usr/bin/python3, then plain words only
    (SAFE_TEMP_SCRIPT_ARG_RE - no quotes or spaces, so no `-c` program).
    Whatever that python does, it can read only what was mounted and write
    only the tmpfs, so the script itself needs no check."""
    if not words or words[0] != "bwrap":
        return False
    i = 1
    unshared = False
    while i < len(words) and words[i] != "--":
        flag = words[i]
        if flag in ("--unshare-all", "--die-with-parent"):
            unshared = unshared or flag == "--unshare-all"
            i += 1
            continue
        if flag in ("--ro-bind", "--symlink"):
            if i + 2 >= len(words):
                return False
            a, b = words[i + 1], words[i + 2]
            if flag == "--ro-bind":
                if a != b or os.path.normpath(a) != a or not is_bwrap_read_mount(a):
                    return False
            elif (a, b) not in BWRAP_SYMLINKS:
                return False
            i += 3
            continue
        if i + 1 >= len(words):
            return False
        value = words[i + 1]
        if flag == "--chdir":
            if os.path.normpath(value) != value or not (
                value + "/"
            ).startswith(REPO_ROOT.rstrip("/") + "/"):
                return False
        elif (flag, value) not in BWRAP_FIXED_PAIRS:
            return False
        i += 2
    if not unshared or i >= len(words):
        return False
    rest = words[i + 1:]
    if not rest or not BWRAP_PYTHON_RE.match(rest[0]):
        return False
    return all(SAFE_TEMP_SCRIPT_ARG_RE.match(w) for w in rest[1:])


COMMAND_LOOKUP_NAME_RE = re.compile(r"^[A-Za-z0-9_.+-]+$")


def is_safe_command_lookup(words):
    """Exact-shape exception for the shell builtin `command` in its lookup
    form only: `command -v NAME...` or `command -V NAME...`, which print
    where each name resolves and run nothing. Any other form of `command`
    RUNS its arguments (`command rm x` is `rm x` past any function), so the
    flag must come first and be the only one, and every name must be a plain
    word - no slash, no expansion."""
    if len(words) < 3 or words[0] != "command" or words[1] not in ("-v", "-V"):
        return False
    return all(COMMAND_LOOKUP_NAME_RE.match(w) for w in words[2:])


GIT_RM_TMP_BASENAME_RE = re.compile(r"^(?:_tmp_|claude_tmp_)[A-Za-z0-9_.-]+$")


def is_safe_git_rm_tmp(words):
    """Exact-shape exception for `git rm <files...>`, matching either of
    two disposable-scratch-script naming conventions: the user's own
    '_tmp_' (e.g. '_tmp_codemod.mjs') or Claude's 'claude_tmp_' (e.g.
    'claude_tmp_deasync_test_leaf.mjs') - the latter exists specifically
    because a leading underscore trips a real, pre-existing crash in
    function_name_to_acronym (its own code comment documents the failure:
    empty first segment when a name starts with '_') the moment such a
    file round-trips through function_transform, so Claude-created scratch
    files use a prefix without one instead. Unlike is_safe_claude_temp_rm/is_safe_verify_html_rm,
    this doesn't trust a fixed Claude-owned directory - it trusts a
    basename convention instead, which is a weaker guarantee (a real file
    anywhere in the repo could coincidentally start with '_tmp_'), so this
    is kept deliberately stricter than those in every other dimension: no
    flags at all are accepted (not even 'v'/'f' - notably no -r/-R, so this
    can never remove a directory, and no -f/--cached, so `git rm`'s own
    refusal to touch a file with uncommitted local modifications stays
    intact as a real safety net rather than being bypassed), no absolute
    paths, and no '../' traversal, applied to every argument's basename.

    Traversal is checked by rejecting any '..' path *segment* directly,
    not just via normpath-equality like the other rm exceptions in this
    file - those all additionally require an absolute-path prefix match
    against a fixed directory, which by itself already rules out a
    leading '..' (an absolute path can't start with one). Paths here are
    relative (that's how `git rm` is actually invoked), so a leading
    '../_tmp_x.mjs' is already in normalized form - normpath() leaves it
    unchanged since there's nothing before the '..' for it to cancel
    against - and would otherwise slip through unnoticed."""
    if len(words) < 3 or words[0] != "git" or words[1] != "rm":
        return False
    paths = words[2:]
    for p in paths:
        if p.startswith("-"):
            return False
        if not SAFE_SCRATCHPAD_PATH_RE.match(p):
            return False
        if os.path.isabs(p):
            return False
        if os.path.normpath(p) != p:
            return False
        if any(part == ".." for part in p.split("/")):
            return False
        if not GIT_RM_TMP_BASENAME_RE.match(os.path.basename(p)):
            return False
    return True


# The letters `file` may be given that only change what it prints or how it
# follows a name. Left out on purpose: -C (compiles a magic file, and writes
# it into the current folder), -m / -f / -F / -P / -e (each takes a value, and
# -m and -f name further files to read), and every flag not listed.
FILE_READ_SHORT_LETTERS = set("bihLzZkENp")
FILE_READ_LONG_FLAGS = {
    "--brief", "--mime", "--mime-type", "--mime-encoding", "--dereference",
    "--no-dereference", "--uncompress", "--uncompress-noreport",
    "--keep-going", "--no-pad", "--preserve-date", "--",
}


def is_safe_file_read(words):
    """Narrow allow-shape for `file`, which names what each file holds and
    writes nothing - except under -C, which compiles a magic file into the
    current folder. That one flag is why `file` holds no plain verb rule, the
    same reason `sort` does not (-o). Accepted shape: `file`, then only the
    printing flags listed above, then names."""
    if not words or words[0] != "file" or len(words) < 2:
        return False
    for w in words[1:]:
        if not w.startswith("-"):
            continue
        if w.startswith("--"):
            if w not in FILE_READ_LONG_FLAGS:
                return False
            continue
        letters = w[1:]
        if not letters or not set(letters) <= FILE_READ_SHORT_LETTERS:
            return False
    return True


def is_safe_bare_mount(words):
    """True iff this is `mount` invoked with zero arguments - the read-only
    form that just lists currently mounted filesystems (equivalent to
    reading /proc/mounts). No `Bash(mount:*)` entry exists in
    permissions.allow because `mount SRC DST` (or any of mount's other
    argument forms - remount, bind mount, -o options, etc.) actually
    changes system state, the same risk class as why bare `rm` isn't
    blanket-trusted either. This exception is deliberately exact-shape
    (no arguments at all) rather than trying to distinguish "safe" flags
    from "unsafe" ones - mount's flag surface is large enough that a
    blacklist/whitelist of individual options isn't worth trusting."""
    return words == ["mount"]


# The hosts this repo published itself, generated from js/curl_read_hosts.mjs
# so a project renamed on that side is not still trusted here under its old
# name. Everything they serve is public already, which is the whole of why
# fetching one of them tells nobody anything.
from curl_read_hosts import CURL_READ_HOSTS

# A host inside this building: this machine, or a device on the same network.
# Recognized by shape and never by name - the only name that would go here is a
# personal machine's, and this file is public. The shape is also what carries
# the safety, because none of these addresses is routable on the internet, so a
# request to one cannot reach anybody at all and what the URL carries stops
# mattering.
CURL_LOCAL_HOST_RE = re.compile(
    r"^(?:localhost"
    r"|127\.\d{1,3}\.\d{1,3}\.\d{1,3}"
    r"|10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
    r"|192\.168\.\d{1,3}\.\d{1,3}"
    r"|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}"
    r"|[A-Za-z0-9-]+\.local)$"
)

# A query string and a fragment are allowed after the path: the dev pages are
# addressed that way (`?chapter=MRK01`, `#c=JAS01,v=3`), and the store's
# listing is (`?prefix=function/&maxResults=5`). The tail is checked by charset
# rather than parsed - `$` is excluded so no expansion can hide in it, and so
# is every character this file counts dangerous, which means a URL is one plain
# word here or it is not a URL at all.
CURL_URL_RE = re.compile(
    r"^(https?)://([A-Za-z0-9._-]+)(?::[0-9]{1,5})?"
    r"([/?#][A-Za-z0-9_.,:/?&=%#+~@;*-]*)?$"
)

CURL_WRITE_OUT_VAR_RE = re.compile(r"%\{[a-z_]+\}")
CURL_WRITE_OUT_ALLOWED_VARS = {
    "http_code", "time_total", "size_download", "url_effective",
}
CURL_WRITE_OUT_LITERAL_RE = re.compile(r"^[A-Za-z0-9_ :./\\\[\]-]*$")


def is_safe_curl_write_out(fmt):
    """True iff `fmt` (curl's -w/--write-out format string) only
    references curl's own read-only, post-transfer metadata fields
    (CURL_WRITE_OUT_ALLOWED_VARS - none of which curl can populate from
    anything other than the completed request/response it already made,
    so none of them are a channel for exfiltrating anything beyond what
    is_safe_curl_read already establishes is safe to request) plus
    plain literal text. There's no code-execution or file-access risk in
    the literal text itself either way - curl only ever prints this
    string, it never shell-interprets it - so this check exists for
    tidiness/narrowness rather than being load-bearing the way the URL and
    flag-shape checks in is_safe_curl_read are."""
    remainder = CURL_WRITE_OUT_VAR_RE.sub("", fmt)
    if not CURL_WRITE_OUT_LITERAL_RE.match(remainder):
        return False
    return all(
        v[2:-1] in CURL_WRITE_OUT_ALLOWED_VARS
        for v in CURL_WRITE_OUT_VAR_RE.findall(fmt)
    )


# Every flag that takes no value. The short ones are handled by the cluster
# pattern instead, because they are written glued together (`-sI`) as often as
# apart, and a cluster of letters that are each valueless is still valueless.
CURL_READ_VALUELESS_FLAGS = {
    "--silent", "--show-error", "--include", "--head", "--fail",
#
# -L (follow a redirect) was absent at first, on the reasoning that it leaves
# the pinned host. The human let it in (2026-11-01) once public reference sites
# joined the host list, because a redirect is narrower than that sounds: the
# next address is chosen by the site, not by the caller, so nothing the caller
# holds rides along to it - no body is sent (-d/-T/-F stay absent), no cookie
# or credential is attached, and the reply still lands only in /dev/null or the
# scratch tree.
    "--compressed", "--location",
}
CURL_READ_SHORT_CLUSTER_RE = re.compile(r"^-[sSiIfL]+$")

# Every flag that takes a value, each of which has its value checked below.
# A flag outside both sets is not rejected by name - it is simply not in the
# list, which is what makes this closed rather than a blacklist to keep up.
CURL_READ_VALUE_FLAGS = {
    "-o", "--output", "-w", "--write-out", "-H", "--header",
    "-m", "--max-time", "--connect-timeout", "--retry",
    "-A", "--user-agent",
}

# A browser name, which some reference sites demand before they answer. Only
# plain words, version numbers and the punctuation browser names use, so no
# quote, newline or shell character can ride along in it.
CURL_READ_USER_AGENT_RE = re.compile(r"^[A-Za-z0-9 ._/();:,+-]{1,200}$")

# A header that asks for a fresh copy rather than a cached one, or states what
# the caller can read. Nothing here can carry a credential out or a body up;
# an Authorization, Cookie or Content-Type header is absent from the set and so
# falls through to a prompt.
CURL_READ_HEADER_NAMES = {
    "cache-control", "pragma", "accept", "accept-encoding",
}
CURL_READ_HEADER_RE = re.compile(r"^([A-Za-z-]+):[ ]?([A-Za-z0-9_,;=./ *+-]*)$")
CURL_READ_NUMBER_RE = re.compile(r"^[0-9]+(\.[0-9]+)?$")


def is_safe_curl_read_url(url):
    """True iff `url` is a plain address this template may fetch: one of the
    hosts this repo published itself, over https, or an address that never
    leaves the building, over either scheme.

    The published hosts are pinned to https because a plain-http request to a
    real network destination can be answered by whoever is in the way; the
    local ones are not, because the dev server only speaks http and there is no
    way to be in between."""
    m = CURL_URL_RE.match(url)
    if not m:
        return False
    scheme, host = m.group(1), m.group(2)
    if CURL_LOCAL_HOST_RE.match(host):
        return True
    return scheme == "https" and host in CURL_READ_HOSTS


def is_safe_curl_output(path):
    """True iff curl's -o target throws the response away or writes it inside
    this session's own scratch tree - the two places a fetched file cannot
    become part of the repo, and cannot become something that later runs."""
    if path == "/dev/null":
        return True
    return is_safe_scratchpad_target(path)


def is_safe_curl_header(header):
    """True iff `header` sets one of the few headers that only ever describe
    how the caller wants the answer, in the plain `Name: value` form."""
    m = CURL_READ_HEADER_RE.match(header)
    if not m:
        return False
    return m.group(1).lower() in CURL_READ_HEADER_NAMES


def is_safe_curl_flag_value(name, value):
    """True iff `value` is one this template may hand to flag `name`. Every
    flag in CURL_READ_VALUE_FLAGS is answered here, so a flag added to that set
    without a case landing here is checked as a number and rejected."""
    if name in ("-o", "--output"):
        return is_safe_curl_output(value)
    if name in ("-w", "--write-out"):
        return is_safe_curl_write_out(value)
    if name in ("-H", "--header"):
        return is_safe_curl_header(value)
    if name in ("-A", "--user-agent"):
        return bool(CURL_READ_USER_AGENT_RE.match(value))
    return bool(CURL_READ_NUMBER_RE.match(value))


def is_safe_curl_read(words):
    """Recognize a read-only fetch: `curl [flags] URL`, every flag named in an
    allowlist and the URL either one this repo published itself or one that
    never leaves the building. `curl` grants no trust at all otherwise (no
    Bash(curl:*) rule exists), since it is the first tool in this file able to
    make an outbound request and, with other flags, to write an arbitrary file
    (-o/-O) or send one (-T/--upload-file, -d/--data, -F).

    Unlike the sed template this is a flag scan rather than an exact word
    shape, because the shapes actually written vary and the exact-shape version
    of this check only ever matched one of them: measured over twenty days, 81
    interruptions were plain fetches of this project's own deployed files, in
    four flag orders, with the URL first about as often as last. An exact shape
    cannot be widened to cover that without becoming a list of exact shapes.

    What holds the safety instead is that the allowlist is of whole flags, and
    every flag in it either takes no value or takes one that is checked: -o
    must name /dev/null or this session's scratch tree, -w may print only
    curl's own metadata about the request it already made, -H may only set a
    caching or accept header, and a time limit must be a number. Everything
    else curl can be asked to do arrives as a flag that is simply absent from
    the set - -T, -d, -F and --upload-file send a body, -O writes a file the
    server names, -K reads further flags from a file this hook never sees, -u
    and --cookie attach credentials, and -L follows a redirect off the pinned
    host and so out of the host allowlist altogether.

    Exactly one word that is neither a flag nor a flag's value is permitted,
    and that word is the URL. A second positional word means the line is doing
    something this template has not read, so it falls through to a prompt."""
    if not words or words[0] != "curl":
        return False
    url = None
    index = 1
    while index < len(words):
        word = words[index]
        index += 1
        if not word.startswith("-"):
            if url is not None:
                return False
            url = word
            continue
        name, glued = word, None
        if word.startswith("--") and "=" in word:
            name, glued = word.split("=", 1)
        if name in CURL_READ_VALUELESS_FLAGS:
            if glued is not None:
                return False
            continue
        if name in CURL_READ_VALUE_FLAGS:
            if glued is not None:
                value = glued
            elif index < len(words):
                value = words[index]
                index += 1
            else:
                return False
            if not is_safe_curl_flag_value(name, value):
                return False
            continue
        if CURL_READ_SHORT_CLUSTER_RE.match(word):
            continue
        return False
    if url is None:
        return False
    return is_safe_curl_read_url(url)


SANDBOX_HEAP_FLAG_RE = re.compile(r"--max-old-space-size=[1-9][0-9]{0,5}")


def sandbox_words_without_heap_flag(words):
    """The sandbox templates with one extra word taken out: a heap size
    written straight after --permission. A throwaway reading a big cache
    runs out of memory without it, and adding it turned the sanctioned
    prompt-free line into a prompt for the human. It only sets how much
    memory node may use - it grants no read, write, process or network -
    so the shape underneath is the one the templates already check. Only
    that one place and a plain number are accepted; anything else is left
    in and fails the exact match as before."""
    if len(words) < 7 or words[5] != "--permission":
        return words
    if not SANDBOX_HEAP_FLAG_RE.fullmatch(words[6]):
        return words
    return words[:6] + words[7:]


SANDBOX_STORAGE_READ_FLAG = "--allow-fs-read=/home/j/a/user/storage"


def sandbox_words_plain(words):
    """The sandbox templates with the extra words that grant nothing more
    taken out: the heap size (sandbox_words_without_heap_flag), and a read
    of the repo's own storage folder. That folder is the function cache, and
    `cat`/`jq`/`grep` already read it unasked; without the flag a throwaway
    handed a storage path was approved and then failed to open it. The read
    stays read-only, with no network, write or process. Accepted only as the
    exact word, either second after the repo read, or alone in front of
    `-e` (is_safe_sandboxed_node_eval) - where it reads less than the repo
    read it stands in for."""
    words = sandbox_words_without_heap_flag(words)
    if len(words) < 8:
        return words
    if words[6].startswith("--allow-fs-read=") and words[7] == SANDBOX_STORAGE_READ_FLAG:
        return words[:7] + words[8:]
    return words


def is_safe_sandboxed_node_eval(words):
    """Recognize exactly one template: an ad-hoc `node -e` snippet run
    under real OS/runtime sandboxing rather than trusted by verb prefix.
    See the module docstring for why this exists and what it was tested
    against. Any deviation - extra/reordered flags, a relative or
    out-of-repo read path, additional --allow-* grants, trailing args -
    is rejected; this only ever matches the one exact shape that was
    actually verified to block fs write, out-of-scope fs read,
    child_process, and network. The one word let in is a heap size - see
    sandbox_words_without_heap_flag."""
    words = sandbox_words_plain(words)
    if len(words) != 9:
        return False
    if words[0:5] != ["unshare", "--net", "--map-root-user", "--", "node"]:
        return False
    if words[5] != "--permission":
        return False
    if not words[6].startswith("--allow-fs-read="):
        return False
    path = words[6][len("--allow-fs-read="):]
    if not os.path.isabs(path) or os.path.normpath(path) != path:
        return False
    if words[6] == SANDBOX_STORAGE_READ_FLAG:
        return words[7] == "-e"
    if path != REPO_ROOT and not path.startswith(REPO_ROOT + os.sep):
        return False
    return words[7] == "-e"


def is_safe_temp_script_path(path):
    """True iff `path` is a plain, already-normalized relative path
    strictly inside this project's scripts/temp/ directory, with a
    .mjs extension. Mirrors is_safe_scratchpad_target's checks (no
    shell metacharacters, no ../ traversal) applied to a different
    target directory. The absolute spelling of this repo's own scripts/temp
    names the same file and depends on no working directory, so it is
    taken as its relative tail."""
    if path.startswith(SCRIPTS_TEMP_PREFIX_ABSOLUTE):
        path = SCRIPTS_TEMP_PREFIX + path[len(SCRIPTS_TEMP_PREFIX_ABSOLUTE):]
    if not SAFE_TEMP_SCRIPT_PATH_RE.match(path):
        return False
    if not path.startswith(SCRIPTS_TEMP_PREFIX):
        return False
    if os.path.normpath(path) != path:
        return False
    return path.endswith(".mjs")


def is_safe_sandboxed_node_script(words):
    """Sibling of is_safe_sandboxed_node_eval: same sandboxing template,
    but running a script file under scripts/temp/ instead of an inline
    -e string. See module docstring for the two extra restrictions
    (read-only, path pinned to scripts/temp/) this adds.

    Trailing arguments to the script ARE accepted, unlike the -e template,
    which pins its length exactly. They cannot escalate: the sandbox blocks
    fs-write, child_process and network whatever argv holds, and the script
    itself is a file Claude may already write freely, so any string passed
    in could equally have been hardcoded there. What that buys is a scratch
    script worth rerunning over a different input instead of being edited
    between runs. Each argument still has to be one plain word by the same
    character allowlist the script path uses, so nothing the tokenizer read
    as a single word can carry shell punctuation into the line."""
    words = sandbox_words_plain(words)
    if len(words) < 8:
        return False
    # A quoted argument of plain words joined by single spaces ("MAT20 26")
    # is as inert as the words themselves - argv cannot escalate here - and
    # it is what a loop over such pairs hands the script when the loop
    # variable is quoted (see for_loop_spaced_readings).
    for argument in words[8:]:
        for piece in argument.split(" "):
            if not SAFE_TEMP_SCRIPT_ARG_RE.match(piece):
                return False
    if words[0:5] != ["unshare", "--net", "--map-root-user", "--", "node"]:
        return False
    if words[5] != "--permission":
        return False
    if not words[6].startswith("--allow-fs-read="):
        return False
    path = words[6][len("--allow-fs-read="):]
    if not os.path.isabs(path) or os.path.normpath(path) != path:
        return False
    if path != REPO_ROOT and not path.startswith(REPO_ROOT + os.sep):
        return False
    return is_safe_temp_script_path(words[7])


XARGS_PLACE_FLAGS = (["xargs", "-I{}"], ["xargs", "-I", "{}"])


def is_safe_xargs_sandboxed_node_script(words):
    """`xargs -I{}` in front of the sandboxed scripts/temp template, with
    `{}` standing only as whole words after the script path. -I hands the
    script one input line per run, at exactly the places `{}` is written,
    and those places are all script arguments - which is_safe_sandboxed_node_
    script already accepts whatever they hold, because the sandbox blocks
    write, child_process and network regardless of argv. A `{}` anywhere in
    front of the script path (a node flag, the read path, the script itself)
    or inside a longer word is refused, since there the input would decide
    what runs rather than what the script reads. Every other xargs flag stays
    unread, as before.

    Bare `xargs` with no flag at all is the same case more simply: it puts
    every input word at the END of the command, which is after the script
    path, so the input only ever lands among the script's arguments."""
    if words[:1] == ["xargs"] and len(words) > 1 and not words[1].startswith("-"):
        rest = words[1:]
        if any("{}" in w for w in rest):
            return False
        return is_safe_sandboxed_node_script(rest)
    for prefix in XARGS_PLACE_FLAGS:
        if words[: len(prefix)] == prefix:
            rest = words[len(prefix):]
            break
    else:
        return False
    script_at = next((i for i, w in enumerate(rest) if w.startswith(SCRIPTS_TEMP_PREFIX)), None)
    if script_at is None:
        return False
    if any("{}" in w for w in rest[: script_at + 1]):
        return False
    if any("{}" in w and w != "{}" for w in rest):
        return False
    if "{}" not in rest:
        return False
    return is_safe_sandboxed_node_script(["x" if w == "{}" else w for w in rest])


def sandbox_read_path_near_miss(words):
    """A command that clearly ATTEMPTS the sandboxed-node throwaway - it opens
    with the exact `unshare --net --map-root-user -- node --permission
    --allow-fs-read=<...>` intent-prefix - but is NOT one of the two sanctioned
    forms (is_safe_sandboxed_node_eval / is_safe_sandboxed_node_script). Returns
    the --allow-fs-read value so main() can DENY with the canonical template
    instead of letting a correctable slip fall through to a human prompt (a
    `silent` verdict). This catches every near-miss in one net: a parent/other
    read path, an ABSOLUTE script path (recognizer wants a relative
    scripts/temp/<name>.mjs), a non-normalized path, a stray extra arg.

    Returns None when it isn't this template at all (so a totally different
    command is left to normal handling) and when it IS a sanctioned form (those
    are already allowed by is_safe before main() reaches here, and excluded here
    too so this never shadows them). The `--net` requirement is part of the
    prefix, so the no-`--net` variant - a real sandbox weakening, not a typo -
    is deliberately NOT treated as a simple near-miss."""
    words = sandbox_words_plain(words)
    if len(words) < 7:
        return None
    if words[0:6] != ["unshare", "--net", "--map-root-user", "--", "node", "--permission"]:
        return None
    # The read flag left out entirely: the template with it added is the fix,
    # so this comes back too. "" stands for the missing path.
    if words[6] == "-e":
        return ""
    if not words[6].startswith("--allow-fs-read="):
        return None
    if is_safe_sandboxed_node_eval(words) or is_safe_sandboxed_node_script(words):
        return None
    return words[6][len("--allow-fs-read="):]


# Matches exactly one sed script shape, anchored start-to-end:
#   - a single `s/PATTERN/REPLACEMENT/FLAGS` substitution, where FLAGS is
#     restricted to digits (occurrence number) plus g/p/I/i/M/m - notably
#     excluding `e` (execute) and `w` (write-to-file);
#   - or a single address (line number, `$`, or a `/regex/` - optionally a
#     `,`-separated range of two) followed by only `d` or `p`.
# PATTERN/REPLACEMENT content itself is unrestricted (any char but an
# unescaped `/` or newline) - letters like e/w are only rejected when they'd
# be read as the trailing command/flag, never as literal pattern text, since
# telling those apart in general requires a real sed parser (see module
# docstring). Only `/` is accepted as the s-command delimiter - alternate
# delimiters (`s#..#..#`, `s,..,..,`) are deliberately out of scope and fall
# through to a real prompt rather than being pattern-matched loosely.
_SED_ADDR = r"(?:\d+|\$|/(?:[^/\\\n]|\\.)+/)(?:,(?:\d+|\$|/(?:[^/\\\n]|\\.)+/))?"
# The print/delete form repeats, joined by semicolons, because a list of
# ranges is the ordinary way to write one - `sed -n '60,66p;79,86p' f` reads
# two stretches of a file in one pass, and reading disjoint stretches is most
# of why anyone reaches for `sed -n` over `head` and `tail`. Accepting one
# and refusing two cost 49 recorded interruptions for a shape no more capable
# than the one already accepted: `p` and `d` write nothing wherever they sit
# in the list, and every other command stays out because each element must
# match this same pair of letters.
#
# The substitute form repeats the same way, and for the same reason: two
# trims in one pass (`s/.*: "//;s/[0-9]*"$//`) is the ordinary spelling, and
# refusing it cost 54 recorded interruptions in the week to 2026-08-18. The
# earlier worry - that a list of substitutes is where a `w` flag would hide -
# is answered by the flag class rather than by the count: `w` is not in
# `[0-9gpIiMm]`, so an element carrying one fails to match and takes the
# whole script with it, whether it sits first, last or alone. Nor can a `w`
# hide by being read as something else: sed parses an `s` command by taking
# the delimiter after `s`, the pattern to the next unescaped delimiter, the
# replacement to the one after that, then flags until `;` or end - which is
# exactly what each element here matches, so a script that matches has only
# one decomposition and it is sed's own. The two lists stay homogeneous - a
# print list and a substitute list are separate branches, never mixed - so
# nothing is accepted here that neither branch would accept by itself.
_SED_PRINT = _SED_ADDR + r"[dp]"
_SED_SUBST = r"s/(?:[^/\\\n]|\\.)*/(?:[^/\\\n]|\\.)*/[0-9gpIiMm]*"
SED_SCRIPT_RE = re.compile(
    r"^(?:"
    + _SED_SUBST + r"(?:;" + _SED_SUBST + r")*"
    + r"|" + _SED_PRINT + r"(?:;" + _SED_PRINT + r")*"
    + r")$"
)


def is_safe_sed(words):
    """Narrow allow-shape for `sed`, mirroring the sandboxed-node templates'
    "exact shape or reject" posture rather than blacklisting dangerous
    tokens. See module docstring for the full risk analysis (why plain
    `-i`/`--in-place` isn't the only danger - GNU sed's `e` command/flag is
    arbitrary code execution and `w`/`W` is an arbitrary-file-write
    primitive, independent of -i; `-f`/`--file=` hides the actual script
    from the command string entirely).

    Accepted shape: `sed` [`-n`] then exactly one of (`-e SCRIPT` | bare
    positional SCRIPT), where SCRIPT matches SED_SCRIPT_RE, followed by
    nothing but plain filename arguments (no further `-`-prefixed flags -
    this alone rejects -i, -f/--file, --posix, a second -e, etc.)."""
    if not words or words[0] != "sed":
        return False
    idx = 1
    if idx < len(words) and words[idx] == "-n":
        idx += 1
    if idx >= len(words):
        return False
    if words[idx] == "-e":
        idx += 1
        if idx >= len(words):
            return False
        script = words[idx]
        idx += 1
    else:
        script = words[idx]
        idx += 1
    if not SED_SCRIPT_RE.match(script):
        return False
    return all(not w.startswith("-") for w in words[idx:])


def time_assignments_first(words):
    """`words` with assignments just after a leading `time` moved in front of
    it, so `time A=1 CMD` is judged exactly as `A=1 time CMD` is.

    `time` is a shell keyword here: it measures the simple command after it,
    and that command may open with assignments. Moving them in front is what
    makes every assignment pass the dangerous-name check, so `time PATH=/tmp ls`
    is refused like `PATH=/tmp ls`. Reading through them in verb_of instead would
    have skipped that check and allowed it.

    Only `time`. `timeout`, `nohup` and the rest run their next word as a
    program, so `timeout 5 A=1 ls` really does run a program named `A=1`."""
    if not words or words[0] != "time":
        return words
    end = 1
    while end < len(words) and ASSIGN_RE.match(words[end]):
        end += 1
    if end == 1:
        return words
    return words[1:end] + ["time"] + words[end:]


def check_simple_commands(tokens, safe_verbs, safe_exact_commands):
    groups = split_statements(tokens)
    if not groups:
        return False
    found_command = False
    for words in groups:
        if not words:
            continue
        found_command = True
        words = time_assignments_first(words)
        # Strip leading `VAR=...` assignment words. An assignment executes no
        # verb of its own - it just sets a shell/environment variable; any
        # `$(...)` in its right-hand side was already validated during
        # tokenize. A simple command that is *only* assignments
        # (apps="...", imp=$(...)) is therefore safe on its own. Assignments
        # to execution-influencing names (PATH, LD_*, IFS, ...) are the one
        # exception - they fail closed so they can't quietly change how a
        # following trusted verb is resolved or what it loads.
        #
        # `IFS=` in front of `read` is the one dangerous name let through:
        # set that way it lasts for the `read` alone, and `read` only uses it
        # to decide where one stored word ends. Anywhere else it still prompts.
        rest = words
        while rest and ASSIGN_RE.match(rest[0]):
            rest = rest[1:]
        verb_is_read = bool(rest) and rest[0] == "read"
        while words:
            m = ASSIGN_RE.match(words[0])
            if not m:
                break
            name = m.group(1)
            if is_dangerous_assignment_name(name):
                if not (verb_is_read and name == "IFS"):
                    return False
            words = words[1:]
        if not words:
            continue
        if words[0] in RESERVED_WORDS:
            raise Unsupported(f"unsupported nested keyword {words[0]!r}")
        if words[0] in SAFE_BUILTINS:
            continue
        if words[0] == "read":
            if is_safe_read(words):
                continue
            return False
        if words[0] == "find" and any(w in FIND_EXEC_FLAGS for w in words[1:]):
            if not is_safe_find_exec(words, safe_verbs):
                return False
            continue
        if is_dangerous_find(words):
            return False
        if is_writing_read_verb(words):
            return False
        if printf_sets_dangerous_variable(words):
            return False
        if " ".join(words) in safe_exact_commands:
            continue
        # The sandbox templates are asked about the command with a time limit
        # taken off the front. `timeout <dur> CMD` and `time CMD` run exactly
        # CMD with exactly its arguments, so the shape underneath is the shape
        # that matters - and a throwaway worth time-limiting is precisely the
        # long-running one. Without this, CLAUDE.md's own sanctioned
        # prompt-free line stopped being prompt-free the moment it was given
        # the wrapper this file trusts everywhere else.
        #
        # `xargs` is deliberately NOT taken off here, although verb_of does
        # take it off. It appends arguments read from standard input, so the
        # words in front of us are not the whole command - an exact-shape
        # template would be approving a call whose real arguments it cannot
        # see. That is harmless for a verb judged by its name and wrong for
        # one judged by its exact form.
        unwrapped = _strip_timing_wrappers(words)
        if (
            verb_of(words) not in safe_verbs
            and not is_safe_sandboxed_node_eval(unwrapped)
            and not is_safe_sandboxed_node_script(unwrapped)
            and not is_safe_xargs_sandboxed_node_script(words)
            and not is_safe_sed(words)
            and not is_safe_file_read(words)
            and not is_safe_bare_mount(words)
            and not is_safe_claude_temp_rm(words)
            and not is_safe_claude_temp_mkdir(words)
            and not is_safe_gloss_write_mv(words)
            and not is_safe_claude_temp_mv(words)
            and not is_safe_claude_temp_cp(words)
            and not is_safe_scripts_temp_cp(words)
            and not is_safe_command_lookup(words)
            and not is_safe_bwrap_python(unwrapped)
            and not is_safe_verify_html_rm(words)
            and not is_safe_scripts_temp_rm(words)
            and not is_safe_git_rm_tmp(words)
            and not is_safe_kill_probe(words)
            and not is_safe_crontab_list(words)
            and not is_safe_lslocks(words)
            and not is_safe_pstree(words)
            and not is_safe_loginctl_list(words)
            and not is_safe_systemctl_list(words)
            and not is_safe_gzip_stdout(words)
            and not is_safe_zcat(words)
            and not is_safe_bc_stdin(words)
            and not is_safe_wrangler_whoami(words)
            and not is_safe_node_version(words)
            and not is_safe_colon_noop(words)
            and not is_safe_fuser_list(words)
            # `unwrapped`, like the sandboxed-node templates and unlike the
            # rest: a fetch is the one thing here that waits on somebody else,
            # so it is written with `timeout 30` in front of it more often than
            # not, and reading `words` meant the wrapper this file recommends
            # was what stopped the fetch being recognised. xargs is still not
            # taken off, so a curl whose real arguments arrive on standard
            # input is judged by none of this and asks.
            and not is_safe_curl_read(unwrapped)
        ):
            return False
    return found_command


# A loop list word that may be substituted into the body. Deliberately the
# same plain charset _literal_var_map accepts for an assignment value: it
# admits a function name, a path, a chapter code - and excludes every
# character that could make the substituted word into something other than
# one plain word. `$` would be a further expansion, `*`/`?`/`[` a glob the
# shell expands against a disk this hook cannot see, and the two sentinel
# characters are how the tokenizer spells a separator and a substitution.
LOOP_LIST_WORD_RE = re.compile(r"^[A-Za-z0-9_./+@:%-]+$")

# More words than anyone writes in a loop by hand, and low enough that a
# generated list cannot turn one hook run into thousands of rule lookups.
LOOP_EXPANSION_LIMIT = 64


def for_loop_expansions(var, list_words, body):
    """The loop body once per word of a literal loop list, with the loop
    variable replaced by that word - or None when the list is not literal
    enough to do that faithfully.

    This is an identity, not a widening. `for g in a b; do node
    scripts/ai.mjs $g; done` runs exactly the two commands the semicolon
    chain `node scripts/ai.mjs a; node scripts/ai.mjs b` runs, and that
    chain is already approved when both names are. Checking the body
    unexpanded could never see either name: the verb reads as `node
    scripts/ai.mjs $g`, which no rule names and no rule could name, so a
    loop over granted functions prompted no matter how many of them were
    granted. Measured at 118 interruptions over twenty days, the largest
    single cost in the record - and every one of them for a command whose
    written-out form needed no approval at all.

    Nothing is trusted here that was not trusted before. Each expansion goes
    back through check_statements, so a word that produces an ungranted verb
    refuses the whole loop exactly as it would on its own line.

    The variable must still mean the same thing throughout the body, so a
    body that rebinds it is refused rather than expanded. Substituting the
    outer word into an inner loop that binds the same name would judge a
    command the shell never runs, and in the direction that matters: an
    inner loop over an ungranted verb would be checked as the outer word's
    granted one. Rebinding is rare and the refusal costs only the prompt
    that was already being paid."""
    if not ASSIGN_RE.match(var + "="):
        return None
    if not list_words or len(list_words) > LOOP_EXPANSION_LIMIT:
        return None
    for word in list_words:
        if not LOOP_LIST_WORD_RE.match(word):
            return None
    for index, token in enumerate(body):
        if token == "read":
            return None
        if token == var and index > 0 and body[index - 1] == "for":
            return None
        assigned = ASSIGN_RE.match(token)
        if assigned and assigned.group(1) == var:
            return None
    # `$gg` is the variable `gg`, not `$g` followed by a letter, so the plain
    # form only matches when no name character follows it. Getting this wrong
    # would substitute into a name that means something else.
    plain = re.compile(r"\$" + re.escape(var) + r"(?![A-Za-z0-9_])")
    braced = "${" + var + "}"
    expansions = []
    for word in list_words:
        one = []
        for token in body:
            substituted = plain.sub(word, token.replace(braced, word))
            one.append(substituted)
        expansions.append(one)
    return expansions


def for_loop_spaced_readings(var, list_words, body):
    """Both possible runs of a loop whose list holds quoted plain words
    joined by single spaces (`for c in "MAT20 26" "PHP04 7"`) - or None when
    the list is not that shape.

    The tokenizer strips quotes, so `$c` and `"$c"` in the body read the
    same here, while the shell runs them differently: unquoted, the item
    splits into separate words; quoted, it stays one word holding a space.
    Which one runs cannot be told from the tokens, so both are returned and
    the caller approves only when every command of both readings is
    approved on its own. That is never wider than either reading: a verb
    that would treat `"a b"` and `a b` differently is judged on each.

    The split reading is only defined where the variable is a whole token;
    one glued into a larger word (`x$c`) splits in ways not worth modelling,
    so that refuses."""
    if not any(" " in word for word in list_words):
        return None
    for word in list_words:
        for piece in word.split(" "):
            if not LOOP_LIST_WORD_RE.match(piece):
                return None
    plain = re.compile(r"\$" + re.escape(var) + r"(?![A-Za-z0-9_])")
    braced = "${" + var + "}"
    whole = {"$" + var, braced}
    for token in body:
        if token not in whole and (plain.search(token) or braced in token):
            return None
    joined = for_loop_expansions(var, [w.replace(" ", "_") for w in list_words], body)
    if joined is None:
        return None
    readings = []
    for word in list_words:
        unsplit = [word if token in whole else token for token in body]
        split = []
        for token in body:
            split.extend(word.split(" ") if token in whole else [token])
        readings.append(unsplit)
        readings.append(split)
    return readings


def check_for_loop(tokens, safe_verbs, safe_exact_commands):
    """Validate a single `for VAR in LIST ; do BODY done` loop. The body may
    itself contain nested for/if blocks (and break/continue), so it's handed
    to check_statements, which recurses - this no longer rejects nested
    control flow. It only verifies the header shape and locates the matching
    'done' (depth-aware over nested openers/closers so a nested block's own
    'done'/'fi' isn't mistaken for this loop's), then every simple command in
    BODY still has its verb checked by that recursion."""
    if len(tokens) < 5 or tokens[1] in RESERVED_WORDS or tokens[2] != "in":
        raise Unsupported("malformed for-loop")
    i = 3
    list_words = []
    while i < len(tokens) and tokens[i] != SEP_SEMI:
        list_words.append(tokens[i])
        i += 1
    if not list_words or i >= len(tokens) or tokens[i] != SEP_SEMI:
        raise Unsupported("malformed for-loop: missing separator before do")
    i += 1
    if i >= len(tokens) or tokens[i] != "do":
        raise Unsupported("malformed for-loop: expected 'do'")
    i += 1
    body_start = i
    depth = 1  # the open 'for'
    while i < len(tokens):
        t = block_keyword(tokens, i)
        if t in BLOCK_OPENERS:
            depth += 1
        elif t in BLOCK_CLOSERS:
            depth -= 1
            if depth == 0:
                break
        i += 1
    if i >= len(tokens) or tokens[i] != "done":
        raise Unsupported("malformed for-loop: missing 'done'")
    if i + 1 != len(tokens):
        raise Unsupported("trailing content after 'done'")
    body = tokens[body_start:i]
    expansions = for_loop_expansions(tokens[1], list_words, body)
    if expansions is None:
        expansions = for_loop_spaced_readings(tokens[1], list_words, body)
    if expansions is not None:
        for one in expansions:
            if not check_statements(one, safe_verbs, safe_exact_commands):
                return False
        return True
    return check_statements(body, safe_verbs, safe_exact_commands)


def check_while(tokens, safe_verbs, safe_exact_commands):
    """Validate a single `while COND ; do BODY done` loop (`until` too - the
    shapes are identical and only the exit sense differs, which is irrelevant
    to whether the commands inside are trusted).

    COND is checked exactly like BODY: it is a command list that really runs,
    so `while rm -rf /; do ls; done` must not ride in on a trusted body. Both
    are handed to check_statements, which recurses, so nested blocks work the
    same as inside a for-loop."""
    i = 1
    depth = 1  # the open 'while'/'until'
    cond_start = i
    while i < len(tokens):
        t = block_keyword(tokens, i)
        if t in BLOCK_OPENERS:
            depth += 1
        elif t in BLOCK_CLOSERS:
            depth -= 1
        elif t == "do" and depth == 1:
            break
        i += 1
    if i >= len(tokens) or tokens[i] != "do":
        raise Unsupported("malformed while-loop: expected 'do'")
    cond = tokens[cond_start:i]
    while cond and cond[-1] == SEP_SEMI:
        cond = cond[:-1]
    if not cond:
        raise Unsupported("malformed while-loop: empty condition")
    i += 1
    body_start = i
    depth = 1
    while i < len(tokens):
        t = block_keyword(tokens, i)
        if t in BLOCK_OPENERS:
            depth += 1
        elif t in BLOCK_CLOSERS:
            depth -= 1
            if depth == 0:
                break
        i += 1
    if i >= len(tokens) or tokens[i] != "done":
        raise Unsupported("malformed while-loop: missing 'done'")
    if i + 1 != len(tokens):
        raise Unsupported("trailing content after 'done'")
    if not check_statements(cond, safe_verbs, safe_exact_commands):
        return False
    return check_statements(tokens[body_start:i], safe_verbs, safe_exact_commands)


def check_if(tokens, safe_verbs, safe_exact_commands):
    """Validate an `if … fi` conditional:
        if COND ; then BODY [ elif COND ; then BODY ]* [ else BODY ] fi
    The tokens between 'if' and 'fi' are split at the depth-0 'then'/'elif'/
    'else' keywords (depth-aware over nested for/if blocks, so a nested
    block's own then/else/do don't count as this if's), the keyword sequence
    is checked to form a well-formed conditional, and every condition and
    every branch is validated with check_statements. Conditions run real
    commands just like branches do, so their verbs are checked the same way;
    break/continue in a branch are trusted via SAFE_BUILTINS. Any malformed
    shape - or an untrusted verb anywhere - falls through (Unsupported / a
    False return) to a real prompt."""
    if len(tokens) < 4 or tokens[0] != "if" or tokens[-1] != "fi":
        raise Unsupported("malformed if: missing 'if'/'fi'")
    segments = []  # (keyword, [tokens]) in source order
    current_kw, current, depth = "if", [], 0
    for j in range(1, len(tokens) - 1):
        t = tokens[j]
        keyword = block_keyword(tokens, j)
        if keyword in BLOCK_OPENERS:
            depth += 1
            current.append(t)
        elif keyword in BLOCK_CLOSERS:
            depth -= 1
            current.append(t)
        elif depth == 0 and keyword in ("then", "elif", "else"):
            segments.append((current_kw, current))
            current_kw, current = t, []
        else:
            current.append(t)
    segments.append((current_kw, current))

    # Keyword sequence must be: if, then, (elif, then)*, [else].
    i, n = 0, len(segments)
    branches = []  # condition/body token lists to validate, in order
    if segments[i][0] != "if":
        raise Unsupported("malformed if")
    branches.append(segments[i][1])
    i += 1
    if i >= n or segments[i][0] != "then":
        raise Unsupported("malformed if: expected 'then'")
    branches.append(segments[i][1])
    i += 1
    while i < n and segments[i][0] == "elif":
        branches.append(segments[i][1])
        i += 1
        if i >= n or segments[i][0] != "then":
            raise Unsupported("malformed if: expected 'then' after 'elif'")
        branches.append(segments[i][1])
        i += 1
    if i < n and segments[i][0] == "else":
        branches.append(segments[i][1])
        i += 1
    if i != n:
        raise Unsupported("malformed if: unexpected keyword sequence")

    found_command = False
    for seg in branches:
        if not seg:
            raise Unsupported("malformed if: empty condition or branch")
        if not check_statements(seg, safe_verbs, safe_exact_commands):
            return False
        found_command = True
    return found_command


def check_statements(tokens, safe_verbs, safe_exact_commands):
    """Validate a statement sequence - either a whole top-level command line
    or the body of a for/if block. split_blocks() breaks it into statements
    (splitting on ';'/'|'/'&&'/'||', but keeping each 'for … done' loop and
    'if … fi' conditional whole); each statement is then a for-loop, an
    if-conditional, or a single simple command. for/if bodies recurse back
    into this function, so blocks nest to any depth while every simple
    command's verb, wherever it sits, is still independently checked. Returns
    True iff at least one command was found and all are trusted; returns False
    the moment an untrusted verb appears; raises Unsupported for any construct
    outside this grammar."""
    found_command = False
    for group in split_blocks(tokens):
        if not group:
            continue
        found_command = True
        if group[0] == "for":
            if not check_for_loop(group, safe_verbs, safe_exact_commands):
                return False
        elif group[0] in ("while", "until"):
            if not check_while(group, safe_verbs, safe_exact_commands):
                return False
        elif group[0] == "if":
            if not check_if(group, safe_verbs, safe_exact_commands):
                return False
        elif group[0] in RESERVED_WORDS:
            raise Unsupported(f"unsupported construct {group[0]!r}")
        elif not check_simple_commands(group, safe_verbs, safe_exact_commands):
            return False
    return found_command


FOR_UNROLL_RE = re.compile(
    r"^(?P<before>(?:.*?[;&\n])?\s*)for\s+(?P<var>[A-Za-z_][A-Za-z0-9_]*)\s+in\s+"
    r"(?P<words>[^;\n'\"]*?)\s*[;\n]\s*do\s+(?P<body>.*?)\s*[;\n]\s*done(?P<after>\s*(?:(?:;|&&|\n).*)?)$",
    re.S,
)
LOOP_CONTROL_WORD_RE = re.compile(r"(?<![A-Za-z0-9_$-])(for|while|until|if|case|done|read)(?![A-Za-z0-9_-])")


def _var_inside_single_quotes(text, var):
    """Whether `$var` occurs anywhere bash would leave it unexpanded: inside
    a single-quoted span that is not itself inside double quotes."""
    reference = re.compile(r"\$(\{" + re.escape(var) + r"\}|" + re.escape(var) + r"(?![A-Za-z0-9_]))")
    quote = None
    i = 0
    while i < len(text):
        c = text[i]
        if quote == "'":
            if c == "'":
                quote = None
            elif reference.match(text, i):
                return True
        elif c == "\\" and quote != "'":
            i += 1
        elif c == "'" and quote is None:
            quote = "'"
        elif c == '"':
            quote = None if quote == '"' else '"'
        i += 1
    return False


def for_loop_unrolled_text(command):
    """The command with its one `for` loop written out as the statements it
    runs - the body once per list word, the variable replaced by that word -
    or None when that cannot be done faithfully.

    check_for_loop already does this on tokens, but only after the whole
    line has been tokenized, and a `$(...)` is validated DURING tokenizing:
    so `for u in A B; do echo "$u $(curl -s $u)"; done` had its inner curl
    judged with `$u` unresolved, an address nobody could vouch for, and the
    loop prompted although both written-out lines are approved on their own.
    Unrolling the text first lets the substitution see the word.

    It is an identity, not a widening, under the conditions checked here:
    exactly one loop and no other block or `read` in the body (so the
    variable means one thing throughout and the expansion count stays one
    list long); list words from the same plain charset the token expansion
    accepts, so a word cannot split, glob or expand further; no reference to
    the variable inside single quotes, where bash would leave it literal; and
    nothing but a statement separator after `done`, since a pipe or redirect
    there would apply to the loop as a whole rather than to its last pass.
    Only the body is substituted - a reference before or after the loop
    keeps its `$` and is judged unresolved, as before."""
    if len(re.findall(r"(?<![A-Za-z0-9_$-])for(?![A-Za-z0-9_-])", command)) != 1:
        return None
    m = FOR_UNROLL_RE.match(command)
    if not m:
        return None
    var, body = m.group("var"), m.group("body")
    words = m.group("words").split()
    if not words or len(words) > LOOP_EXPANSION_LIMIT:
        return None
    if not all(LOOP_LIST_WORD_RE.match(w) for w in words):
        return None
    if LOOP_CONTROL_WORD_RE.search(body):
        return None
    if re.search(r"(?<![A-Za-z0-9_])" + re.escape(var) + r"=", body):
        return None
    if _var_inside_single_quotes(body, var):
        return None
    plain = re.compile(r"\$" + re.escape(var) + r"(?![A-Za-z0-9_])")
    braced = "${" + var + "}"
    passes = [plain.sub(lambda _: w, body.replace(braced, w)) for w in words]
    after = m.group("after").strip()
    return m.group("before") + "; ".join(passes) + (" " + after if after else "")


def is_safe(command, safe_verbs, safe_exact_commands, outer_vars=None):
    unrolled = for_loop_unrolled_text(command)
    if unrolled is not None:
        try:
            if is_safe(unrolled, safe_verbs, safe_exact_commands, outer_vars):
                return True
        except Unsupported:
            pass
    # A `VAR=<literal path>` assignment belongs to the whole command line, so
    # the map is carried INTO each `$(...)` as well: `S=/tmp/...; echo "$(wc -c
    # < $S/f)"` reads the same file whether or not a substitution wraps it, and
    # validating the inner text alone would leave $S unresolved and prompt.
    # Resolution only ever adds recognition - a resolved path still has to pass
    # the same charset and scratchpad checks, so nothing widens.
    vars_here = dict(outer_vars or {})
    vars_here.update(_literal_var_map(command))

    def subst_validator(inner):
        # A `$(...)` is trusted iff its inner command is itself entirely
        # made of already-trusted verbs - exactly the same requirement every
        # other link in a chain must meet. An inner command this hook can't
        # confidently parse (Unsupported) is treated as untrusted rather than
        # letting the exception propagate, so the enclosing command falls
        # through to a real prompt.
        try:
            return is_safe(inner, safe_verbs, safe_exact_commands, vars_here)
        except Unsupported:
            return False

    tokens = tokenize(command, subst_validator, vars_here)
    if not tokens:
        return False
    _JUDGED_VARS.append(vars_here)
    try:
        return check_statements(tokens, safe_verbs, safe_exact_commands)
    finally:
        _JUDGED_VARS.pop()


def matched_leading_verb(command, safe_verbs):
    """Return the allow-list verb whose literal prefix the native
    permission engine would match against this raw command string, or
    None. Mirrors the engine's own "Bash(verb:*)" prefix matching so we
    only intervene on commands it would otherwise have silently allowed.

    Deliberately uses a plain startswith with no word-boundary check:
    the exact boundary semantics of the native matcher aren't known from
    here, and guessing a narrower boundary risks silently missing a real
    gap (e.g. "git status; rm -rf ~" has no space after "git status"
    before the ';'). A boundary-less match can only make this hook
    intervene *more* often than necessary, never less - the failure mode
    of being wrong here is an extra "ask" prompt, not a missed hole.

    The longest match wins, because safe_verbs is a set and its order changes
    per process. Taking the first hit let "function_auto_check" answer for a
    command that really runs the also-granted "function_auto_checked", and the
    mid-word branch then blamed the wrong word and said splitting cannot help."""
    matches = [verb for verb in safe_verbs if command.startswith(verb)]
    if not matches:
        return None
    return max(matches, key=len)


VERB_WORD_CONTINUES_RE = re.compile(r"^[A-Za-z0-9_./-]")


def verb_matched_mid_word(command, verb):
    """True iff `verb` matched inside a longer word rather than at a word
    boundary - e.g. the rule "node scripts/ai.mjs function_new" matching
    "node scripts/ai.mjs function_new_getter probe".

    matched_leading_verb is deliberately boundary-less (see its docstring),
    and that has to stay: the native engine's own prefix matching would
    otherwise allow such a command outright, and this hook's "ask" is what
    stops it. But the two cases need different words. A boundary match with
    trailing content is a chain, and splitting it into separate calls is
    real advice. A mid-word match is a wholly different command that merely
    shares an opening, so there is nothing to split, and being told to split
    it costs a turn spent trying. What it needs is a grant of its own name."""
    rest = command[len(verb):]
    return bool(VERB_WORD_CONTINUES_RE.match(rest))


NODE_EVAL_FLAGS = ("-e", "--eval", "-p", "--print")


def is_node_eval_flag(word):
    """True iff `word` is a node flag that evaluates a script string given on
    the command line (`-e`/`--eval`) or evaluates-and-prints one
    (`-p`/`--print`), including the glued `--eval=CODE`/`--print=CODE` forms.
    This is the arbitrary-code surface `node` exposes with no script file -
    see find_raw_node_eval."""
    return word in NODE_EVAL_FLAGS or word.startswith("--eval=") or word.startswith("--print=")


def _strip_timing_wrappers(words):
    """`words` with any leading `timeout <dur>` / `time` / `/usr/bin/time
    <flags>` removed - the wrappers that run exactly the command they are
    given, with exactly its arguments, and only bound or measure it.

    The narrow sibling of transparent_wrapper_skip, which also removes
    `xargs`. That one is right for verb_of, where the question is which name
    is being run; it is wrong for an exact-shape template, where the question
    is what the whole command is, because xargs takes further arguments from
    standard input that no template can see."""
    while words:
        skip = timeout_wrapper_skip(words)
        if skip:
            words = words[skip:]
            continue
        if words[0] == "time" and len(words) >= 2 and not words[1].startswith("-"):
            words = words[1:]
            continue
        skip = time_wrapper_skip(words)
        if skip:
            words = words[skip:]
            continue
        break
    return words


def _strip_command_prefixes(words):
    """Drop leading `VAR=...` assignments and transparent `xargs`/`timeout
    <dur>`/`time` wrappers from a simple command's word list - the same
    unwrapping verb_of applies, via the same transparent_wrapper_skip - so
    the real command word lands at words[0]."""
    while words:
        if ASSIGN_RE.match(words[0]):
            words = words[1:]
            continue
        skip = transparent_wrapper_skip(words)
        if skip == 0:
            break
        words = words[skip:]
    return words


def statements_words(text):
    """Yield each statement/pipe segment of `text` as a word list with its
    leading assignments and transparent wrappers already stripped - the walk
    every deny-floor finder opens with, written once.

    An unparseable command (redirection, subshell, `$(...)`, backgrounding)
    yields NOTHING rather than raising, so a caller's loop simply does not run
    and it falls through to its own abstaining return. That is the behaviour
    all these finders already had: unparseable is not evidence, so a floor must
    never deny on a guess. Callers keep their own `return None`/`return False`
    because the floors disagree about which means "found nothing", and folding
    that in would make one of the two lie.

    find_python_eval deliberately does NOT use this: it treats Unsupported as a
    positive signal rather than an abstention, handing the command to
    find_stdin_program_unparsed, since `<<` heredoc is exactly how an
    interpreter is fed code without a flag. A helper that swallows Unsupported
    cannot express that, and it should stay visible where it happens."""
    try:
        tokens = tokenize(text)
    except Unsupported:
        return
    for words in statements_words_bodies_skipped(text):
        # A loop or `if` body opens on `do`/`then`/`else`: the command behind
        # it is the one every finder means, and without this each one missed it.
        while words and words[0] in STATEMENT_STARTERS:
            words = words[1:]
        yield _strip_command_prefixes(words)


def statements_words_bodies_skipped(text):
    """statements_words without reaching into loop and `if` bodies: a body
    statement keeps its leading `do`/`then`/`else`, so a finder testing
    words[0] passes over it. Only for a finder judging words a loop variable
    fills in - the loop's own allow substitutes the values first, and a body
    read with `$c` still in it is not what runs."""
    try:
        tokens = tokenize(text)
    except Unsupported:
        return
    for words in split_statements(tokens):
        yield _strip_command_prefixes(words)


def find_raw_node_eval(command):
    """True iff `command` runs a raw (un-sandboxed) `node` with an eval flag,
    so main() can DENY it with an instructive message instead of letting it
    fall through to a human approval prompt. The one sandboxed template that
    IS allowed (is_safe_sandboxed_node_eval) never reaches here - is_safe()
    has already returned "allow" for it before main() calls this.

    Detection reuses the same quote-aware tokenizer, so a literal 'node -e'
    inside a quoted argument (e.g. `grep 'node -e' file`) is NOT matched -
    only an actual `node` command word carrying an eval flag is. Leading
    `VAR=...` assignments and transparent `xargs`/`timeout <dur>` prefixes are
    unwrapped the same way verb_of does. Any command the tokenizer can't parse
    (redirection, subshells, `$(...)`, backgrounding) raises Unsupported and is
    reported as "not detected" - it falls through to normal handling rather
    than being force-denied on a guess."""
    for words in statements_words(command):
        if words and words[0] == "node" and any(is_node_eval_flag(w) for w in words[1:]):
            return True
    return False


NODE_EVAL_DENY_REASON = (
    "Raw `node -e` can't be approved here - please don't hand the human a "
    "prompt to rubber-stamp. Two supported paths instead:\n"
    "  - read-only one-off (auto-approved, no prompt):\n"
    "    unshare --net --map-root-user -- node --permission "
    f"--allow-fs-read={REPO_ROOT} -e '<script>'\n"
    "  - anything that writes, or that you'd run more than once: add a "
    "committed function to scripts/r.mjs and run it as `node scripts/r.mjs "
    "<fn> <args>` (ask the human to allow-list that one function once via a "
    "Bash(node scripts/r.mjs <fn>:*) rule; after that, any args flow through "
    "with no prompt).\n"
    "See CLAUDE.md - 'Throwaway node - never raw `node -e`'."
)


PYTHON_PROGRAMS = ("python", "python2", "python3")


def find_python_eval(command):
    """True iff `command` runs `python`/`python2`/`python3` with a `-c` flag -
    arbitrary code from the command line, the exact analog of a raw `node -e`
    (find_raw_node_eval) and floored the same way so main() can DENY it with a
    redirect instead of handing the human a prompt. Without this floor, a `-c`
    is merely `silent` and becomes a bypass: blocked on `node -e`, a Claude
    could pivot to `python -c` and only get a prompt. python invoked on a script
    FILE (`python3 foo.py`) is a different surface and is deliberately left
    alone - the hook itself runs that way.

    Same quote-aware tokenizer and prefix-unwrapping as the node-eval floor, so
    a literal 'python3 -c' inside a quoted argument (e.g. `grep 'python3 -c'
    file`) is NOT matched, and a leading VAR=.../timeout wrapper is unwrapped.
    An unparseable command raises Unsupported. It used to fall through to
    normal handling rather than being force-denied on a guess, but a heredoc is
    exactly what makes a command unparseable, so that left the stdin spellings
    of the same eval uncovered - see find_stdin_program_unparsed, which is what
    that case is now asked."""
    try:
        tokens = tokenize(command)
    except Unsupported:
        return find_stdin_program_unparsed(command)
    for words in split_statements(tokens):
        # A loop or `if` body opens on `do`/`then`/`else`; the eval behind it
        # is the same eval, and without this it fell through to a prompt.
        while words and words[0] in STATEMENT_STARTERS:
            words = words[1:]
        words = _strip_command_prefixes(words)
        if words and words[0] in PYTHON_PROGRAMS and "-c" in words[1:]:
            return True
        if words and words[0] in STDIN_PROGRAMS and "-" in words[1:]:
            return True
        if words and words[0] in SHELL_PROGRAMS and "-c" in words[1:]:
            return True
        if words and words[0] in SCRIPT_EVAL_PROGRAMS and "-e" in words[1:]:
            return True
    return False


# A shell handed `-c` is the widest arbitrary-execution seam there is: every
# floor above it - the dispatcher floor, the eval floors, the raw-git refusal -
# is a statement about a command line, and `sh -c '<anything>'` writes a fresh
# command line the guard never sees. It is floored with the rest rather than
# left to prompt, on the rule that anything which executes freely has to be
# narrowed to a safe shape first. A shell reached through `find -exec` is a
# different word position and keeps its existing answer; only a shell invoked
# as the command itself is caught here.
SHELL_PROGRAMS = ("sh", "bash", "zsh", "dash", "ksh")

# The same seam wearing two more names. Enumerating the interpreters matters
# more than covering any one of them: a floor that names a single program is a
# signpost to the next program, and the pivot from a blocked node to an
# unblocked python is the reason this family exists at all.
SCRIPT_EVAL_PROGRAMS = ("perl", "ruby")


# An interpreter reads its program from standard input in three spellings:
# an explicit `-` in place of a script name, a heredoc (`<<`), and a
# herestring (`<<<`). All three are `-c` with the code moved off the argument
# list, so the floor has to cover them or it only blocks the spelling it
# happens to name. This was a live bypass, not a theoretical one:
# `python3 - <<PY ... PY` was used to rewrite a repo file and reached the
# human as a prompt, because `<<` makes the command unparseable and an
# unparseable command was reported as "nothing found here".
STDIN_PROGRAMS = PYTHON_PROGRAMS + ("node",)

# The timeout prefix as this floor has to see it: the same flag forms
# timeout_wrapper_skip accepts, spelled again because a command this fires on
# is one the tokenizer gave up on, so there is no word list to hand that
# parser. The two must widen together - a shape the skipper unwraps and this
# floor does not is a shape that carries an interpreter past the floor.
TIMEOUT_PREFIX_TEXT = (
    r"\btimeout(?:"
    r"\s+(?:-[ks]|--kill-after|--signal)(?:=\S+|\s+\S+)"
    r"|\s+(?:--preserve-status|--foreground|-v|--verbose)"
    r")*\s+\S+"
)

STDIN_PROGRAM_TEXT = re.compile(
    r"(?:^|[;&|]|\bxargs\b|" + TIMEOUT_PREFIX_TEXT + r")\s*"
    r"(?:python3?|python2|node)\b"
    r"[^;&|]*?(?:<<<|<<|(?<=\s)-(?=\s|$))"
)


def find_stdin_program_unparsed(command):
    """True iff a command the tokenizer gave up on nonetheless shows an
    interpreter being handed its program on standard input.

    It is deliberately a text match, and deliberately reachable only after
    Unsupported. A command that parses is answered by tokens, where a quoted
    'python3 <<EOF' inside a grep pattern is plainly not an invocation; this
    fallback sees no such difference. Restricting it to what already failed to
    parse keeps that bluntness away from every command that could be read
    properly, and what it does reach was heading for a human prompt anyway, so
    the worst it can do is turn one prompt into a message Claude can act on."""
    return bool(STDIN_PROGRAM_TEXT.search(command))


# A heredoc whose output lands in a file is the shell writing a file, and the
# tools already do that better: Write for a new file, Edit for a change to an
# existing one. The difference that matters is failure. Edit names the text it
# expects to replace and fails loudly when a peer has moved it; a heredoc
# append is blind, so under several Claudes sharing one working directory it
# silently doubles a section or lands in a file that has moved on. It also
# always prompts, because a heredoc is unparseable, and the same append shape
# recurs constantly (sermon logs, memory notes) - a standing prompt for the one
# operation the tools were built for.
HEREDOC_FILE_WRITE_TEXT = re.compile(
    r"(?:(?:>>?\s*\S+|\btee\b)[^\n]*<<)|(?:<<[^\n]*>>?\s*\S+)"
)

QUOTED_SPAN_TEXT = re.compile(r"'[^']*'?|\"[^\"]*\"?")

HEREDOC_FILE_WRITE_DENY_REASON = (
    "Writing a file through a heredoc can't be approved here - use the Write "
    "tool for a new file, or the Edit tool to change an existing one.\n"
    "  - Edit states the text it is replacing, so when a peer has already "
    "changed that region it fails loudly instead of appending a second copy. "
    "A heredoc append cannot tell the difference.\n"
    "  - Several Claudes share this one working directory, so a blind append "
    "is how a memory note or a sermon log quietly ends up with the same entry "
    "twice.\n"
    "  - The tools never prompt for this; a heredoc always does, because a "
    "heredoc is not parseable, and this exact append shape recurs constantly.\n"
    "Redirecting a COMMAND's output to a file is untouched - this is only "
    "about a heredoc, where the text being written is already in your hands. "
    "See CLAUDE.md - 'Create that file with the `Write` tool, never "
    "`cat > ... <<EOF`'."
)


def find_heredoc_file_write(command):
    """True iff `command` feeds a heredoc into a file - `cat > f <<EOF`,
    `cat >> f <<EOF`, `tee f <<EOF`.

    Text-matched for the same reason as find_stdin_program_unparsed: a heredoc
    is what makes a command unparseable, so tokens are not available to answer
    with. Both halves are required - a redirect into a file AND a heredoc - so
    a bare `cat <<EOF` with nowhere to land keeps its existing answer, and so
    does an ordinary `<cmd> > file` with no heredoc in it.

    Two narrowings stand in for the tokenizer, and both are needed. Only the
    FIRST line is read, because that is where a heredoc's operator and its
    redirect must both appear, while the body below can say anything at all -
    including, in this repo, sermon text full of apostrophes. And quoted spans
    in that line are blanked first, so a command that merely quotes this shape
    (`grep 'cat >> f << EOF' notes.txt`, or a test loop passing the shape as an
    argument) is not mistaken for performing it. An unterminated quote is
    blanked to end of line, which is the safe direction: it hides a mention
    rather than inventing one."""
    first_line = command.split("\n")[0]
    unquoted = QUOTED_SPAN_TEXT.sub(" ", first_line)
    return bool(HEREDOC_FILE_WRITE_TEXT.search(unquoted))


# An in-place stream edit is the third spelling of "the shell writes a file",
# after `node -e` and the heredoc, and it is the one that keeps being reached
# for on this repo's own source. It is never allow-listed, so today it prompts
# a human for a change the Edit tool makes with no prompt at all - the settings
# file runs in acceptEdits, so Edit and Write on a repo file are already free.
# The prompt therefore buys nothing and costs a click, and worse, it teaches
# the shape: a Claude who got a yes once reaches for `sed -i` again.
#
# The failure mode is the same one the heredoc note describes, and sharper.
# `sed -i 's/a/b/'` rewrites every match in the file and reports nothing about
# how many there were, so a pattern meant for one call site silently changes
# five, and a pattern that matches nothing silently changes none - both exit 0.
# Edit names the exact text it is replacing and refuses when that text is not
# there or is not unique, which under several Claudes editing one working
# directory is the whole difference between a change and a guess. For a
# structural change there is better still: a named transform edits the AST and
# carries every caller and import with it.
IN_PLACE_EDIT_TEXT = re.compile(
    r"\b(?:sed|perl)\b[^|;&\n]*?\s(?:-[a-zA-Z]*i[a-zA-Z]*(?:\.\w+)?|--in-place)"
    r"(?=[\s=]|$)"
)

IN_PLACE_EDIT_DENY_REASON = (
    "Editing a file in place from the shell can't be approved here - use the "
    "Edit tool, which needs no approval on this repo.\n"
    "  - `sed -i` replaces EVERY match and tells you nothing about how many "
    "there were. A pattern you meant for one call site quietly changes five, "
    "and a pattern that matches nothing quietly changes none. Both exit 0, so "
    "neither looks any different from success.\n"
    "  - Edit names the exact text it is replacing and fails loudly when that "
    "text has moved or is not unique. Several Claudes share this one working "
    "directory, so that difference is the whole point.\n"
    "  - For a STRUCTURAL change to a js/*.mjs function - renaming a symbol, "
    "adding or dropping a parameter, moving a definition - reach for a named "
    "transform instead: it edits the AST and carries every caller, import and "
    "alias with it, which no text replace can do. See CLAUDE.md, 'Editing with "
    "transforms', and find one with `node scripts/ai.mjs functions_search "
    "js_,<verb>`.\n"
    "Reading with sed is untouched - this is only the in-place flag."
)


def find_in_place_edit(command):
    """True iff `command` rewrites a file in place with sed or perl.

    Quoted spans are blanked first, for the same reason as
    find_heredoc_file_write: a command that merely quotes the shape (a grep
    pattern, a test case naming it) is not performing it. Over-blanking hides
    a mention rather than inventing one, which here means the command keeps
    the answer it has today instead of gaining a wrong one.

    Only the flag decides. `sed -n`, `sed -e`, a sed in a pipeline writing to
    stdout - none of those touch a file, and all keep their existing answer.
    The flag is matched as a cluster (`-i`, `-ni`, `-in`, `-i.bak`) and as
    GNU's long spelling, because every one of them writes."""
    unquoted = QUOTED_SPAN_TEXT.sub(" ", command)
    return bool(IN_PLACE_EDIT_TEXT.search(unquoted))


# A sleep-loop waiting on `pgrep` can never end, and that is a fact about the
# shape rather than a guess about the wait. This hook only ever sees a command
# that Claude's Bash tool will run as `bash -c '<command>'`, so the pattern
# handed to `pgrep -f` is sitting in that shell's OWN command line - and -f
# matches full command lines. pgrep excludes itself but not its parent, so the
# waiting shell finds itself on every pass, the condition stays true forever,
# and the session behind it never gets its tool call back.
#
# Demonstrated directly on 2026-08-03: `pgrep -af "ai.mjs qa_gate_run"`, run
# through this same seam, listed its own bash -c wrapper among the matches -
# alongside two shells that had been going round `while pgrep -f "ai.mjs
# qa_gate_run"; do sleep 30; done` for twenty-one hours, each finding the other
# and itself. Twelve such shells were alive at once that morning, none younger
# than eighteen hours, none of which had ever terminated: about two hundred and
# fifty session-hours. Every one had been auto-approved, because a loop that
# sleeps burns no processor and prints nothing, so nothing else on this machine
# can see it - the runaway check needs CPU time, and the session that wrote it
# is blocked on the very call it would have to make to notice.
#
# An anchored pattern (`^node …$`) would not self-match, so this is not quite
# every possible spelling - but nothing here needs the escape hatch, because
# the loop itself is unnecessary. A command run in the background reports its
# own completion.
PGREP_WAIT_LOOP_TEXT = re.compile(
    r"\b(?:while|until)\b.*?\bpgrep\b.*?\bdo\b.*?\bsleep\b.*?\bdone\b",
    re.DOTALL,
)

PGREP_WAIT_LOOP_DENY_REASON = (
    "A loop that waits on `pgrep` can't be approved here, because it can "
    "never finish - and you do not need it at all.\n"
    "  - THE BUG: this command runs as `bash -c '<your command>'`, so the "
    "pattern you hand `pgrep -f` is sitting in that shell's own command line. "
    "`-f` matches full command lines, and pgrep excludes itself but not its "
    "parent. So the waiting shell finds ITSELF on every pass, the condition "
    "never goes false, and your session never gets this tool call back. "
    "Twelve shells were found stuck this way at once, none younger than "
    "eighteen hours.\n"
    "  - WHAT TO DO INSTEAD: run the thing in the background and let it tell "
    "you. A backgrounded command re-invokes you when it exits, so there is "
    "nothing to wait for. If you truly must poll something external, the "
    "Monitor tool waits without a shell.\n"
    "  - Nothing else on this machine can see this mistake: a sleeping loop "
    "uses no processor, so the runaway check cannot find it, and it prints "
    "nothing, so it does not look wrong. `node scripts/ai.mjs "
    "processes_sleep_loop_waiting` lists any that are already going."
)


def find_pgrep_wait_loop(command):
    """True iff `command` is a while/until loop that tests `pgrep` and sleeps.

    Quoted spans are blanked first, so a command that merely names the shape
    (a grep pattern, a corpus case) is not mistaken for performing it. The
    pgrep must come BEFORE the loop's `do`, which is what keeps an ordinary
    loop that happens to call pgrep in its body out of this - only the loop
    whose CONDITION is the pgrep can hang on the self-match."""
    unquoted = QUOTED_SPAN_TEXT.sub(" ", command)
    return bool(PGREP_WAIT_LOOP_TEXT.search(unquoted))


# The same certainty from the other direction: a loop whose condition is the
# constant true has no exit at all. `while true; do node …; sleep 3; done` was
# the fourth stuck shape found on 2026-08-03, and the expensive one - it had
# been starting a full dispatcher every three seconds for the better part of a
# day, on a machine roughly ten sessions share, so it loaded everyone else's
# work as well as consuming its own.
#
# `break` and `exit` are the only things that can end such a loop, so a body
# holding either keeps its existing answer. That exception is what separates a
# claim about the shape from a guess: without a break there is provably no way
# out, and with one there is nothing here to say.
CONSTANT_LOOP_TEXT = re.compile(
    r"\b(?:while\s+(?:true\b|:)|until\s+false\b).*?\bdo\b.*?\bsleep\b.*?"
    r"\bdone\b",
    re.DOTALL,
)

CONSTANT_LOOP_ESCAPE_TEXT = re.compile(r"\b(?:break|exit)\b")

CONSTANT_LOOP_DENY_REASON = (
    "A `while true` loop that sleeps has no way to end, so it can't be "
    "approved here - and a backgrounded command already does what it was "
    "reaching for.\n"
    "  - There is no exit condition and no `break`, so this runs until "
    "somebody kills it. Your session is blocked on this tool call for exactly "
    "that long: one was found on 2026-08-03 that had been restarting a full "
    "dispatcher every three seconds for most of a day, loading a machine that "
    "about ten sessions share.\n"
    "  - WHAT TO DO INSTEAD: run the command in the background. It re-invokes "
    "you when it exits, so there is nothing to poll for. To watch something "
    "genuinely external, the Monitor tool waits without holding a shell.\n"
    "  - A loop with a real `break` in its body is untouched; this is only "
    "about the one that cannot reach an end."
)


def find_constant_loop(command):
    """True iff `command` loops on a constant condition, sleeps, and has no
    `break` or `exit` anywhere in it.

    Quoted spans are blanked first for the usual reason, and that blanking is
    also what makes the escape check honest: a `break` that only appears
    inside a string is not an exit, and blanking removes it before it can be
    mistaken for one."""
    unquoted = QUOTED_SPAN_TEXT.sub(" ", command)
    if not CONSTANT_LOOP_TEXT.search(unquoted):
        return False
    return not CONSTANT_LOOP_ESCAPE_TEXT.search(unquoted)


# A command that takes a file path can never be granted - one grant would
# cover any file - so each of these has a granted twin that takes only the
# names and reads a fixed scratch file. Handed exactly that file, the path
# form is the twin spelled the long way, and asked the human every chapter
# (twice for the notes one on 2026-12-17, after its twin was granted). Each
# row: the path-taking command, the file it is handed as a pattern over its
# own name arguments, and the twin's command line built from those names.
FIXED_PATH_TWINS = (
    (
        re.compile(
            r"(?:^|[;&|]\s*)node\s+(?:\S*/)?scripts/ai\.mjs\s+"
            r"g_arc_feedback_add_chapter_file\s+([A-Z0-9]+)\s+"
            r"(?:\S*/)?scripts/temp/fit_notes_([A-Z0-9]+)\.json(?=\s|$|[;&|])"
        ),
        lambda m: f"node scripts/ai.mjs g_arc_feedback_add_chapter_temp {m.group(1)}"
        if m.group(1) == m.group(2) else None,
    ),
    # The same notes in other kinds - weight_notes_, and whatever reading comes
    # next - each asked again until the kind became an argument (2026-12-18).
    (
        re.compile(
            r"(?:^|[;&|]\s*)node\s+(?:\S*/)?scripts/ai\.mjs\s+"
            r"g_arc_feedback_add_chapter_file\s+([A-Z0-9]+)\s+"
            r"(?:\S*/)?scripts/temp/([a-z0-9]+)_notes_([A-Z0-9]+)\.json(?=\s|$|[;&|])"
        ),
        lambda m: f"node scripts/ai.mjs g_arc_feedback_add_chapter_notes_temp {m.group(1)} {m.group(2)}"
        if m.group(1) == m.group(3) else None,
    ),
    (
        re.compile(
            r"(?:^|[;&|]\s*)node\s+(?:\S*/)?scripts/ai\.mjs\s+g_arc_write_file\s+"
            r"(?:\S*/)?scripts/temp/arc_([A-Z0-9]+)_([A-Za-z]+)\.json\s+"
            r"([A-Z0-9]+)\s+([A-Za-z]+)(?=\s|$|[;&|])"
        ),
        lambda m: f"node scripts/ai.mjs g_arc_write_temp {m.group(3)} {m.group(4)}"
        if (m.group(1), m.group(2)) == (m.group(3), m.group(4)) else None,
    ),
)


def find_fixed_path_twin(command):
    """The twin's command line when `command` hands a path-taking command
    exactly the scratch file its granted twin reads, else None."""
    for pattern, twin in FIXED_PATH_TWINS:
        for match in pattern.finditer(command):
            line = twin(match)
            if line:
                return line
    return None


def fixed_path_twin_deny_reason(line):
    return (
        f"Run `{line}` instead. It is granted and reads that same scratch "
        "file itself; the form handed a path can never be granted, because "
        "one grant would cover any file, so it asks the human on every run."
    )


# A sleep loop that polls `ai.mjs <name>_line` and greps its action is a
# monitor typed out in the shell. Its `$(...)` is unreadable here, so it asks
# the human on every run - three times in one day for the held-books writer on
# 2026-12-13. When `<name>_watch` exists in js/, that loop is already a
# command, approved once; this names it. Only a loop that sleeps counts, and
# only when the twin's file is really there, so nothing is denied without a
# working replacement to point at.
LINE_POLL_TEXT = re.compile(
    r"\b(?:while|until)\b.*?\bdo\b.*?scripts/ai\.mjs\s+([a-z0-9_]+)_line\b"
    r".*?\bsleep\b.*?\bdone\b",
    re.DOTALL,
)


def find_line_poll_watch(command):
    """The `_watch` twin's name when `command` is a sleep loop polling a
    `_line` command whose twin exists in js/, else None."""
    unquoted = QUOTED_SPAN_TEXT.sub(" ", command)
    match = LINE_POLL_TEXT.search(unquoted)
    if not match:
        return None
    watch = match.group(1) + "_watch"
    if not os.path.isfile(os.path.join(REPO_ROOT, "js", watch + ".mjs")):
        return None
    return watch


def line_poll_watch_deny_reason(watch):
    return (
        f"This loop is already a command: run `node scripts/ai.mjs {watch}` "
        "instead. It is approved, polls the same state every few seconds, "
        "prints each wake-up action on its own line, and ends at done - so the "
        "same greps still fire, and the human is not asked to approve the "
        "typed-out loop on every run."
    )


PYTHON_EVAL_DENY_REASON = (
    "An interpreter handed code on the command line can't be approved here. "
    "That is one seam wearing many names, and all of them are floored the same "
    "way: `python -c`, `node -e`, `perl -e`, `ruby -e`, a shell's `sh -c` / "
    "`bash -c`, and the same code moved onto standard input instead "
    "(`python3 - <<PY`, `node -`, `python3 <<< '...'`). Each can shell out, "
    "write files, and reach the network, so none is ever auto-trusted - "
    "anything that executes freely has to be narrowed to a safe shape first. "
    "Four supported paths instead, best first:\n"
    "  - EDITING A FILE: use the Edit tool (or Write for a brand-new file). "
    "A script that rewrites a file is the wrong instrument for it - Edit fails "
    "loudly on a conflict where a scripted replace silently does nothing.\n"
    "  - WORK THE REPO SHOULD KNOW HOW TO DO: add a committed JS function and "
    "run it as `node scripts/ai.mjs <fn> <args>`. Repo functions beat scripting, "
    "and this repo's language is JS, not Python.\n"
    "  - inspecting or parsing text/JSON: use trusted verbs (grep, wc, head, "
    "sort) - e.g. a decision field is `grep -o '\"decision\": \"[a-z]*\"'`.\n"
    "  - a read-only one-off (auto-approved, no prompt): the sandboxed node "
    "throwaway, unshare --net --map-root-user -- node --permission "
    f"--allow-fs-read={REPO_ROOT} -e '<script>'.\n"
    "If none of those fit a genuine one-off, ask the human. See CLAUDE.md - "
    "'Throwaway node - never raw `node -e`'."
)


# Library functions that run arbitrary code/commands from their own
# arguments - shell-out (command_line_generic), `new Function` eval
# (eval_console_log_replace), or download-and-run remote code
# (firebase_storage_function_run_generic). Invoked *directly* as
# `node <dispatcher> <fn> <args>` they're `node -e` by another name, so they
# get the same floor treatment: denied even if allow-listed (the check runs
# before the allow decision in main). This does NOT touch internal use - a
# committed function that imports one and calls it with fixed arguments never
# reaches the command line, so it's unaffected.
#
# Imported, not duplicated: denied_dispatcher_functions.py is GENERATED from
# js/functions_command_seams.mjs (the source of truth), which is the same list
# the JS side fences its dispatchers against. Two hand-kept copies could only
# ever be checked for agreement after the fact; one source cannot disagree with
# itself. Regenerate with `node scripts/r.mjs python_mirrors_write`; drift fails
# `q` via python_mirrors_assert. An import of a literal rather than a runtime
# read, for the same reason as NODE_DISPATCHER_SCRIPTS above - a read that could
# fail would fail OPEN, and this is the floor. A missing module raises here.
from denied_dispatcher_functions import DENIED_DISPATCHER_FUNCTIONS


def find_cmp_command(command):
    """True iff `command` runs `cmp`, so main() can DENY it with a redirect to
    `diff -q` instead of handing the human a prompt.

    A floor of the mildest kind: `cmp` is not dangerous, it is redundant.
    Reading two files and reporting whether they differ is exactly what the
    already-trusted `diff` does, and `diff -q a b` carries the same exit
    status as `cmp -s a b` (0 identical, 1 differ) - including on binary
    input, where it prints "Binary files a and b differ" and still exits 1.
    So the reword is total, and the choice is between adding a second verb to
    the trusted set for no new capability or teaching the one spelling that
    is already trusted. This takes the second.

    Why deny rather than leave it to prompt: `cmp` is never allow-listed, so
    a deny can only ever convert a prompt into a redirect Claude acts on
    itself - the same reasoning as the sed -i floor above it, and the same
    reason the trusted-verb-plus-cmp chain (`ls -l x && cmp -s a b && echo`)
    was reaching a human at all. Nothing here is protective; the prompt was
    pure friction.

    Quote-aware like find_raw_node_eval, so `grep 'cmp -s' file` is not
    matched - only an actual `cmp` command word - and leading assignments /
    timeout prefixes are unwrapped the same way. An unparseable command
    falls through to normal handling rather than being denied on a guess."""
    for words in statements_words(command):
        if words and words[0] == "cmp":
            return True
    return False


CMP_DENY_REASON = (
    "`cmp` isn't approved here, and it doesn't need to be - please don't "
    "hand the human a prompt for it. Use `diff` instead, which is already "
    "auto-approved:\n"
    "  cmp -s a b   ->   diff -q a b >/dev/null\n"
    "Both exit 0 when the files are identical and 1 when they differ, so a "
    "`&& echo SAME || echo DIFFERENT` chain behaves identically - and with "
    "`diff` the whole chain auto-approves instead of asking."
)


def find_denied_dispatcher_function(command):
    """If `command` directly invokes `node <dispatcher> <fn>` (any script in
    NODE_DISPATCHER_SCRIPTS, relative or absolute path) with <fn> in
    DENIED_DISPATCHER_FUNCTIONS, return that fn name so
    main() can DENY it; else None. Quote-aware like find_raw_node_eval, and
    leading assignments / xargs / timeout prefixes are unwrapped the same way;
    an unparseable command returns None and falls through to normal handling."""
    for words in statements_words(command):
        if (
            len(words) >= 3
            and words[0] == "node"
            and dispatcher_script_is(words[1])
            and words[2] in DENIED_DISPATCHER_FUNCTIONS
        ):
            return words[2]
    return None


# A function's own full name: lower snake_case, the shape every file under
# js/ is named. Anything else in the function-name slot (a $variable, a glob, a
# path) is a name this guard cannot resolve, so the dead-name floor abstains on
# it rather than guessing.
FUNCTION_NAME_TEXT = re.compile(r"^[a-z][a-z0-9_]*$")


def repos_function_names():
    """Every live function name across the sibling repos - one function per
    file, <repo>/js/<name>.mjs. The repos folder is REPO_ROOT's parent and the
    layout is functions_path(), so this reads the same set repos_names() and
    function_name_to_path_search() do, without running node. Returns None when
    nothing can be read, so the caller fails open instead of denying blind."""
    repos_folder = os.path.dirname(REPO_ROOT)
    try:
        repo_names = os.listdir(repos_folder)
    except OSError:
        return None
    names = set()
    for repo_name in repo_names:
        if repo_name == ".vscode":
            continue
        try:
            entries = os.listdir(os.path.join(repos_folder, repo_name, "js"))
        except OSError:
            continue
        for entry in entries:
            if entry.endswith(".mjs"):
                names.add(entry[: -len(".mjs")])
    if not names:
        return None
    return names


FUNCTION_DECLARATION_RE = re.compile(
    r"^export\s+(?:async\s+)?function\s+(\w+)\s*\(([^)]*)\)", re.MULTILINE
)


def function_declared_parameter_count(name):
    """How many parameters `<repo>/js/<name>.mjs` declares, or None when that
    cannot be read or parsed. Same one-function-per-file layout
    repos_function_names() walks, so no node has to run."""
    repos_folder = os.path.dirname(REPO_ROOT)
    try:
        repo_names = os.listdir(repos_folder)
    except OSError:
        return None
    for repo_name in repo_names:
        path = os.path.join(repos_folder, repo_name, "js", name + ".mjs")
        try:
            with open(path) as handle:
                source = handle.read()
        except OSError:
            continue
        for match in FUNCTION_DECLARATION_RE.finditer(source):
            if match.group(1) != name:
                continue
            declared = match.group(2).strip()
            if not declared:
                return 0
            return len(declared.split(","))
        return None
    return None


def find_argumentless_dispatcher_call(command):
    """If `command` runs `node scripts/ai.mjs <fn>` with no arguments at all
    for a function that declares some, return (name, count); else None.

    A correctness floor of the same kind as the dead-name one above, and
    provable for the same reason: this repo has no optional, defaulted or
    variadic parameters, and `ao` writes an `arguments_assert(arguments, N)`
    into the body, so a call that supplies none of N can only throw or
    silently do nothing. Both outcomes read as an answer, which is what makes
    the shape worth denying rather than prompting - CLAUDE.md warns against
    calling a transform bare precisely because what comes back looks like a
    report on the function and is a report on the missing arguments.

    Only the *zero* arguments case fires. A short count is equally doomed but
    needs the tokenizer's word list to agree with what the shell would pass,
    and fails open here instead. Redirections are dropped during tokenize, so
    `node scripts/ai.mjs <fn> 2>&1 | grep ...` still arrives as three words."""
    for words in statements_words(command):
        if (
            len(words) == 3
            and words[0] == "node"
            and ai_script_is(words[1])
            and FUNCTION_NAME_TEXT.match(words[2])
        ):
            count = function_declared_parameter_count(words[2])
            if count:
                return (words[2], count)
    return None


def open_twin_advice(command):
    """An extra sentence when the dispatcher function ends in `_open` and a
    function of the same name without that suffix exists; else empty text.

    Advice only, never a decision, and that is the point. The reason is
    narrower than it first looks, and the first version of this note got it
    wrong: it said the seam REFUSES to open an editor, so the call fails
    either way. `file_open` used to throw exactly so - it no longer does. It
    prints the file instead when this invocation did not want an editor,
    because the throw came after the work had already been done and advised
    calling a twin that some twenty openers do not have, so what Claude saw
    was a failure for a rename that had in fact landed.

    What survives, and is the whole reason for the sentence: the grant the
    message above suggests is UNCONSTRUCTIBLE for a `_open` name.
    permission_grant_refusals turns it down by name and
    permission_editor_open_gate_run would fail the build on the rule. So the
    advice sends Claude to spend a human prompt and reach a refusal, where
    naming the twin costs one approval that never has to be given again.

    Kept as advice because "ends in _open" is not the same question as "opens
    an editor" - of the names carrying that suffix, most are ordinary domain
    functions (a bracket character, a bible panel, a browser window). Denying
    on the suffix would refuse those outright; adding a sentence costs
    nothing when it does not apply and the human still decides."""
    for words in statements_words(command):
        if (
            len(words) >= 3
            and words[0] == "node"
            and ai_script_is(words[1])
            and words[2].endswith("_open")
        ):
            twin = words[2][: -len("_open")]
            live_names = repos_function_names()
            if live_names and twin in live_names:
                return (
                    f"\nNOTE: `{words[2]}` ends in `_open`. If it is the "
                    f"showing-in-an-editor twin of `{twin}`, prefer `{twin}` "
                    "- the grant suggested above cannot be written for a "
                    "name ending that way (permission_grant_refusals turns "
                    "it down and the editor-open gate would fail on the "
                    "rule), so approving it here is a one-off every time, "
                    "while the twin can be granted once."
                )
    return ""


PATH_TAKING_NAME_TWIN = {"file_js_parse": "function_parse"}

JS_FILE_PATH_RE = re.compile(r"^js/([a-z][a-z0-9_]*)\.mjs$")


def path_taking_name_twin_call(command):
    """If `command` is a lone dispatcher call to a path-taking function whose
    argument is `js/<name>.mjs` for a live `<name>`, return
    (fn, twin, name); else None.

    The pair in PATH_TAKING_NAME_TWIN is hand-written and one entry long on
    purpose. `file_js_parse` cannot be granted - the refusal checker turns
    down a parameter reading as a path, and rightly, because one rule would
    cover every argument the function is ever handed, including a path out of
    the repo. `function_parse` reaches the identical parse through a function
    NAME, which is why it can be and is granted. So the prompt Claude was
    about to spend is one it can never stop spending, while a rewrite one
    word wide never asks again.

    Deriving the pairing rather than listing it would mean knowing in python
    which function wraps which, so it is listed, and the caller only advises
    where the advice is TRUE: the argument has to be a `js/<name>.mjs` path
    for a name that exists, because that is exactly the case
    function_name_to_path_search can resolve. `scripts/ai.mjs` and a path in
    /dev/shm fall through untouched and keep prompting, which is correct -
    the twin cannot reach those."""
    statements = list(statements_words(command))
    if len(statements) != 1:
        return None
    words = statements[0]
    if len(words) != 4 or words[0] != "node" or not ai_script_is(words[1]):
        return None
    twin = PATH_TAKING_NAME_TWIN.get(words[2])
    if twin is None:
        return None
    match = JS_FILE_PATH_RE.match(words[3])
    if match is None:
        return None
    name = match.group(1)
    live_names = repos_function_names()
    if not live_names or name not in live_names or twin not in live_names:
        return None
    return (words[2], twin, name)


def path_taking_name_twin_ask_reason(fn, twin, name):
    return (
        f"`{fn}` has no grant and cannot be given one - its parameter reads "
        "as a path, and a single rule would cover every path it is ever "
        f"handed. `{twin}` takes a function NAME, reaches the same parse "
        "through function_name_to_path_search, and is already allow-listed, "
        "so it never asks.\n"
        f"  - run instead: `node scripts/ai.mjs {twin} {name}`\n"
        f"  - it answers the same {{ast, code, f_path}}\n"
        "Approving this one is fine if you meant the path itself; the point "
        "is only that this prompt returns every time and the twin's does not."
    )


PKILL_ADVICE_TWIN = "process_end"


def pkill_advice_pattern(command):
    """If `command` is a lone `pkill` that nothing granted, return the word it
    matches on; else None.

    A pkill that reaches here is one no rule spells, so it is about to cost a
    prompt with no message in it, and it will cost that prompt every time it
    is written again - the recurring targets already hold exact-text rules and
    the rest are one-offs, so there is no rule to add that would end this.
    What ends it is not sweeping: `pgrep -af` is allow-listed and prints the
    set, `process_end` takes one pid and is allow-listed too, so the pair asks
    nothing and ends exactly what was looked at.

    That is a different kind of advice from the twin above - it does not name
    a substitute for the target, because no granted pkill is a substitute for
    another one. Killing vite does not kill webpack. It names a substitute for
    the SHAPE.

    The last word is the pattern: every spelling here is a flag or two and
    then the thing to match. Nothing is advised when there is no such word,
    and nothing when process_end has gone from the repo, because the advice
    has to name a command that answers."""
    statements = list(statements_words(command))
    if len(statements) != 1:
        return None
    words = statements[0]
    if not words or words[0] != "pkill" or len(words) < 2:
        return None
    live_names = repos_function_names()
    if not live_names or PKILL_ADVICE_TWIN not in live_names:
        return None
    pattern = words[-1]
    if not pattern or pattern.startswith("-"):
        return None
    return pattern


def pkill_advice_ask_reason(pattern):
    return (
        "`pkill` ends EVERY process matching, sight unseen, and this exact "
        "text has no rule - so this prompt returns every time it is written. "
        "Two commands do the same job and both are already auto-approved:\n"
        f"  - `pgrep -af {pattern}` prints what would die\n"
        f"  - `node scripts/ai.mjs {PKILL_ADVICE_TWIN} <pid>` ends the one "
        "you meant\n"
        "That matters with several of us in this one directory: pkill matches "
        "by command line, not by owner, so a sweep aimed at your own gate run "
        "ends every peer's as well. A pid cannot do that by accident.\n"
        "Approving this one is fine if the sweep really is what you meant."
    )


def argumentless_dispatcher_deny_reason(name, count):
    return (
        f"`{name}` declares {count} parameter(s) and this call supplies none, "
        "so it would throw rather than tell you anything about the function - "
        "and the throw is about the missing arguments, not about it. Nothing "
        "in this repo takes an optional or defaulted parameter, so there is no "
        "reading of this that works.\n"
        f"  - to check it still loads and normalizes: `node scripts/ai.mjs "
        f"function_auto_check {name}` (allow-listed, writes nothing, answers "
        "{name, ok, error_message})\n"
        f"  - to see what it does: read `js/{name}.mjs`\n"
        "  - to actually run a transform: give it a selector and its arguments "
        "through `function_select_apply_args <fn> <selector> <selector_args> "
        f"{name} <args>`.\n"
        "See CLAUDE.md - 'To sanity-check that a function still loads'."
    )


def alias_full_name(name):
    """The full function name an alias key points at, or None. ai.mjs refuses
    shorthand, so an alias arriving at this seam is a dead name whose fix is
    exact - name the function the alias currently points at.

    Both spellings of the store are tried because the file has moved once
    already, from data/ into data/given/settings/, and nothing said so: this
    reads only to word the denial, so a stale path fails open and the alias
    gets the generic dead-name advice instead - which tells the agent to run
    `function_new ao`, creating a function that squats an alias key. The
    verdict is a deny either way, so the damage was to the correction and not
    to the decision. `guard_gate_run` carries a case for it, which is what
    turned a silent wrong message into a red gate."""
    for parts in (("data", "given", "settings", "aliases.json"), ("data", "aliases.json")):
        try:
            with open(os.path.join(REPO_ROOT, *parts)) as handle:
                aliases = json.load(handle).get("aliases") or {}
        except (OSError, ValueError, AttributeError):
            continue
        full = aliases.get(name)
        if isinstance(full, str) and full:
            return full
    return None


def function_name_near_misses(name, live_names):
    """Up to three live names sharing at least two underscore-separated words
    with `name`, closest first (most words shared, then fewest words differing).
    A dead name is nearly always a real function misremembered, so the neighbours
    are the correction - naming them is what makes the deny self-serviceable."""
    words = set(name.split("_"))
    scored = []
    for live in live_names:
        live_words = set(live.split("_"))
        shared = len(words & live_words)
        if shared < 2:
            continue
        scored.append((-shared, len(live_words ^ words), live))
    scored.sort()
    return [live for _, _, live in scored[:3]]


def find_dead_dispatcher_function(command):
    """If `command` runs `node scripts/ai.mjs <fn>` for a plain function name no
    repo defines, return that name so main() can DENY it; else None.

    A dead name cannot succeed - the dispatcher throws on it - so a prompt costs
    the human a click and still fails. Denying instead hands the correction back
    into the agent loop, where the near-miss live names can actually be used.
    Safe as a floor: it only ever fires on a command that was going to fail, and
    a dangling allow rule (a grant left behind by a deleted function) should not
    outrank that. Fails open everywhere - unparseable command, unresolvable
    name, unreadable repos folder all return None."""
    candidates = []
    for words in statements_words(command):
        if (
            len(words) >= 3
            and words[0] == "node"
            and ai_script_is(words[1])
            and FUNCTION_NAME_TEXT.match(words[2])
        ):
            candidates.append(words[2])
    if not candidates:
        return None
    live_names = repos_function_names()
    if live_names is None:
        return None
    for name in candidates:
        if name not in live_names:
            return name
    return None


def dead_dispatcher_deny_reason(name, live_names):
    aliased = alias_full_name(name)
    if aliased:
        return (
            f"`{name}` is an alias key, not a function name, and scripts/ai.mjs "
            f"takes full names only. It currently points at `{aliased}` - run "
            f"`node scripts/ai.mjs {aliased} <args>` instead. (Aliases are for "
            "the human at the keyboard; a permission rule is matched as literal "
            "text, so granting an alias would follow it wherever it is later "
            "repointed. See CLAUDE.md - 'Two seams'.)"
        )
    near = function_name_near_misses(name, live_names or set())
    # The search advice is now said in BOTH cases, not only when there are no
    # neighbours, because the neighbours can be present and still be the wrong
    # direction. Measured over recent transcripts: `function_source` was called
    # 20-odd times and every call meant "show me this function's source", while
    # its only two-word-sharing neighbours are `function_source_remove` and
    # `function_source_replace` - both WRITERS. The reader is `function_read`,
    # which shares one word and so can never be offered. A dead name that is a
    # strict subset of live names gets neighbours that merely extend it, and
    # that is exactly the case where a guess by symmetry went wrong. Naming the
    # search keeps the next move stated when the list does not hold the answer.
    suggestion = "Closest live names: " + ", ".join(near) + ". " if near else ""
    suggestion += (
        "Find the real name with `node scripts/ai.mjs functions_search "
        "<substrings>` (AND-of-substrings over function names), or "
        "`node scripts/ai.mjs functions_prose_search <words>` to search what "
        "functions say they are for rather than what they are called."
    )
    return (
        f"No function named `{name}` exists in any repo, so this command would "
        f"throw rather than do anything. {suggestion} If you meant to create it, "
        f"run `node scripts/ai.mjs function_new {name}` first - and if you "
        "already did, run the create as its own call so the file exists before "
        "this one is checked."
    )


def find_non_ai_scripts_invocation(command):
    """If `command` directly runs `node scripts/<X>` for any script under the
    repo's scripts/ directory other than ai.mjs, return that path so main() can
    DENY it; else None. The whole directory is fenced to ai.mjs: r.mjs/rl.mjs/
    g.mjs are the human's function seams, and p.mjs/u.mjs/the config files are
    the human's utilities - Claude runs repo work only through ai.mjs.

    Matches the same `node <script> ...` shape as the eval floor: the script in
    word position 1 after the usual prefix-strip (assignments, time/timeout/
    xargs). This deliberately does NOT catch the sanctioned sandboxed throwaway
    (`unshare ... node --permission ... scripts/temp/x.mjs`), whose script arg
    is not in position 1 - that path stays allowed by is_safe_sandboxed_node_*.
    An unparseable command returns None and falls through to normal handling."""
    for words in statements_words(command):
        if (
            len(words) >= 2
            and words[0] == "node"
            and scripts_path_is(words[1])
            and not ai_script_is(words[1])
        ):
            return words[1]
    return None


def non_ai_scripts_deny_reason(script):
    return (
        f"`node {script}` is refused: Claude runs the repo only through "
        "scripts/ai.mjs, which takes full function names (no alias/acronym) and "
        "prints lossless JSON. Everything else under scripts/ - r.mjs/rl.mjs/"
        "g.mjs and the human's utilities - is the human's, not Claude's. If this "
        "was going to run a repo function, run `node scripts/ai.mjs "
        "<full_function_name> <args>` instead. (Throwaway node goes through the "
        "sandboxed unshare form in CLAUDE.md.) See CLAUDE.md - 'Two seams: "
        "ai.mjs for Claude, r.mjs for the human'."
    )


def find_sandbox_path_near_miss(command):
    """True (returns the offending --allow-fs-read value) iff any statement in
    `command` attempts the sandboxed-node throwaway but isn't a sanctioned form
    (see sandbox_read_path_near_miss), so main() can DENY it with the canonical
    template; else None. Quote-aware and prefix-unwrapping like the other floor
    finders; an unparseable command returns None and falls through to normal
    handling. Returns "" (still not None) if the flag value is empty - the deny
    still fires; main() only tests `is not None`."""
    for words in statements_words_bodies_skipped(command):
        path = sandbox_read_path_near_miss(words)
        if path is not None:
            return path
    # Inside a loop body only the read path is judged: a `$c` argument there
    # is filled in by the loop's own allow, but no loop value can repair the
    # folder the sandbox is opened on.
    for words in statements_words(command):
        path = sandbox_read_path_near_miss(words)
        if path is not None and path != REPO_ROOT:
            return path
        # Nor can a loop value repair the script word: a bare `l2_conv.mjs`
        # run after a cd into scripts/temp asked the human on 2026-12-16,
        # where the same loop spelling scripts/temp/l2_conv.mjs is approved.
        plain = sandbox_words_plain(words)
        if path == REPO_ROOT and len(plain) > 7 and plain[7] != "-e" and "$" not in plain[7] and not is_safe_temp_script_path(plain[7]):
            return path
    return None


def sandbox_path_near_miss_deny_reason():
    return (
        "Sandboxed node: this opens like the throwaway sandbox but isn't the "
        "exact sanctioned shape, so the guard won't auto-approve it. The read "
        f"path must be exactly {REPO_ROOT} (not a parent or other dir), and a "
        "script must be a scripts/temp/<name>.mjs path (relative, or absolute under this repo), "
        "run from the repo root. Rewrite as exactly one of:\n"
        f"  unshare --net --map-root-user -- node --permission --allow-fs-read={REPO_ROOT} -e '<script>'\n"
        f"  unshare --net --map-root-user -- node --permission --allow-fs-read={REPO_ROOT} scripts/temp/<name>.mjs\n"
        "Both auto-approve with no prompt. Either may add "
        f"`{SANDBOX_STORAGE_READ_FLAG}` straight after the repo read, and the "
        "`-e` form may use it in place of the repo read; `-e` takes no "
        "arguments, so pass a file to a scripts/temp script instead. To read JSON outside the repo, "
        "`jq` runs unasked on any path - `jq length FILE` counts a list. "
        "If you genuinely need a different "
        "sandbox, ask the human. See CLAUDE.md - 'Throwaway node - never raw `node -e`'."
    )


# Words that make a command a structure rather than a sequence. A ';' inside a
# loop or a conditional separates parts of ONE command, so splitting there
# produces fragments that mean nothing on their own - `do node ...` is not a
# command. Seeing any of these is the signal to leave the command whole.
SHELL_STRUCTURE_WORDS = {
    "for", "while", "until", "do", "done",
    "if", "then", "elif", "else", "fi",
    "case", "esac", "function", "select",
}

STATEMENT_SEPARATORS = (";", "&&", "||")


def split_top_level_statements_text(command):
    """Split `command` at top-level ';', '&&' and '||', outside quotes, and
    return the pieces. Returns None when the command should be left whole - it
    contains a shell structure word, a subshell, or a substitution, where a
    separator is part of one command rather than between two.

    Pipes are deliberately NOT split points: `a | b` is a single command whose
    halves have no meaning apart, and the guard already answers a pipe of
    trusted verbs on its own.

    A bracket inside quotes is only a letter, as in `grep -E 'a(b|c)'`, so only
    one outside quotes leaves the command whole. A backtick stays refused
    anywhere, and so does `$(`, because both run a command inside double quotes.
    Every caller only sends a chain back to the agent, so a wrong split here
    costs a call and cannot let anything run."""
    if "`" in command or "$(" in command or "\n" in command:
        return None
    pieces = []
    current = ""
    quote = ""
    index = 0
    while index < len(command):
        ch = command[index]
        # A backslash keeps the next letter as a letter, outside quotes and
        # inside double quotes alike, so `"a\"b"` stays one quoted word. Inside
        # single quotes it is only a letter itself.
        if ch == "\\" and quote != "'":
            current += command[index:index + 2]
            index += 2
            continue
        if quote:
            current += ch
            if ch == quote:
                quote = ""
            index += 1
            continue
        if ch in "'\"":
            quote = ch
            current += ch
            index += 1
            continue
        if ch in "()":
            return None
        two = command[index:index + 2]
        if two in ("&&", "||"):
            pieces.append(current)
            current = ""
            index += 2
            continue
        if ch == ";":
            pieces.append(current)
            current = ""
            index += 1
            continue
        current += ch
        index += 1
    if quote:
        return None
    pieces.append(current)
    stripped = [p.strip() for p in pieces]
    kept = [p for p in stripped if p]
    for piece in kept:
        first = piece.split()[0] if piece.split() else ""
        if first in SHELL_STRUCTURE_WORDS:
            return None
    return kept


TIME_SUBSHELL_RE = re.compile(r"^\s*time\s+\(\s*(.+?)\s*\)\s*$", re.DOTALL)

# The same wrapper wherever it stands, not only as the whole command. Group 1
# keeps whatever preceded it (start of string, or a separator) so the rewrite
# puts it back; group 2 is the inner command, which may hold no parenthesis of
# its own. `( time CMD )` stays excluded by construction - this needs `time`
# BEFORE the bracket, and there the parentheses decide whose stderr a
# following redirect catches.
TIME_SUBSHELL_ANY_RE = re.compile(r"(^|[;&|]\s*)time\s+\(\s*([^()]*?)\s*\)")

# An `&` acting as a control operator - backgrounding, or the first half of
# `&&` - as opposed to one naming a file descriptor. `2>&1` and `>&2` are
# redirections and change nothing about what is timed; `a && b` and `cmd &`
# are list operators, and `time ( a && b )` measures both where `time a && b`
# measures only the first. Written as "an ampersand not preceded by a
# redirection character" so the everyday `2>&1` inside a timed command is not
# mistaken for one - which it was, on the first cut of this, refusing exactly
# the shape the rewrite exists for.
SUBSHELL_CONTROL_AMPERSAND_RE = re.compile(r"(?<![<>])&")

# Constructs whose effect a subshell deliberately contains. `cd` and a
# variable assignment both outlive the command when the parentheses go, and
# the working directory persists between Bash calls here - so for these the
# parentheses are load-bearing and stripping them is a behaviour change, not
# a reword. They keep falling through to a real prompt.
SUBSHELL_LOAD_BEARING_RE = re.compile(r"(^|[\s;&|])(cd\s|[A-Za-z_][A-Za-z0-9_]*=)")


def time_subshell_stripped(command, safe_verbs, safe_exact_commands):
    """For `time ( CMD )` where the parentheses are pure grouping, the same
    command without them; otherwise None.

    A subshell is not a shape this hook parses, so `time (timeout 900 node
    scripts/ai.mjs <granted fn> > /dev/null 2>&1)` fell through to a prompt
    even though every verb in it was trusted - and the human was asked to
    approve a command that differs from an approved one by two characters.
    Answering that with a deny naming the stripped form costs no human
    click: the caller reads the reason and reissues.

    Deliberately the narrowest shape that is provably identical. `time` runs
    a subshell either way, so the measurement does not change, and the whole
    command must be the wrapper - `( time CMD ) 2>&1 | grep real` is
    excluded, because there the parentheses decide whose stderr the
    redirect catches and stripping them would silently measure something
    else. A `cd` or an assignment inside means the subshell is containing
    something, so that is excluded too.

    Only offered when the stripped form actually passes: a deny must always
    leave a way forward, or it is worse than the prompt it replaced."""
    ("The wrapper no longer has to be the whole command. Labelling a "
     "measurement is the ordinary way to write one - `echo \"=== cold:\"; "
     "time ( ... )` - and matching only a whole-command wrapper meant that "
     "one echo in front turned a deny that reworded itself into a plain "
     "prompt with no advice in it. Every occurrence is rewritten instead, "
     "and the result is checked as a whole, so the answer is the same "
     "whether the timing stands alone or sits in a chain.")
    matches = list(TIME_SUBSHELL_ANY_RE.finditer(command))
    if not matches:
        return None
    for match in matches:
        inner = match.group(2)
        if SUBSHELL_LOAD_BEARING_RE.search(inner):
            return None
        # A separator inside the parentheses makes the strip a behaviour
        # change rather than a reword: `time ( a; b )` measures both, while
        # `time a; b` measures only the first. A pipe is fine - bash's `time`
        # keyword times a whole pipeline either way - so only these two are
        # refused, and refusing the whole rewrite is right, because a command
        # carrying one such wrapper should not be half-reworded.
        if ";" in inner or SUBSHELL_CONTROL_AMPERSAND_RE.search(inner):
            return None
    stripped = TIME_SUBSHELL_ANY_RE.sub(lambda m: m.group(1) + "time " + m.group(2), command)
    try:
        if not is_safe(stripped, safe_verbs, safe_exact_commands):
            return None
    except Unsupported:
        return None
    return stripped


# Characters that may not stand between a statement's start and the
# arithmetic being hoisted out of it. Each one is a shape where "just before
# this statement" stops being one plain place: a quote could hide the
# separator found, a pipe or ampersand puts the statement inside a list or a
# pipeline, a bracket inside a group, and a dollar another expansion whose
# order against the hoisted one would have to be argued for.
ARITHMETIC_HOIST_PREFIX_REFUSED = set("'\"`|&(){}<>\\$")


def _unquoted_at(command, index):
    """True when `index` in `command` stands outside every quote."""
    quote = None
    i = 0
    while i < index:
        c = command[i]
        if quote == "'":
            if c == "'":
                quote = None
        elif quote == '"':
            if c == "\\":
                i += 1
            elif c == '"':
                quote = None
        elif c == "\\":
            i += 1
        elif c in ("'", '"'):
            quote = c
        i += 1
    return quote is None


def arithmetic_substitutions_hoisted(command, safe_verbs, safe_exact_commands):
    """For a command whose only unreadable part is a `$(...)` inside `$((
    ... ))`, the same command with each such substitution moved into a
    variable set just before its statement; otherwise None.

    The guard never reads a command run from inside arithmetic, so `echo
    $(( $(grep -a pswpin /proc/vmstat | cut -d' ' -f2) - a ))` prompted
    although every verb in it is trusted - pasted twice in one week, the
    same swap check each time, and each time the fix was a person passing a
    reword along by hand. `b=$(...)` then `$(( b - a ))` is that reword,
    and the guard already reads both halves.

    Why the two spellings do the same thing: the substitution runs at the
    same point - first among the statement's expansions, since nothing that
    could expand stands before it - and bash reads a variable inside
    arithmetic as the expression its value spells, which is what the
    substituted text was read as. Empty output is 0 both ways. The only
    leftover is a variable the shell keeps, under a name the command does
    not already use.

    Narrow on purpose. The statement must start at the beginning or after a
    `;` or newline outside quotes, with nothing between that start and the
    arithmetic that is quoted, piped, grouped, a list operator, another
    expansion, or a shell keyword - each of those makes "just before this
    statement" a place that needs arguing for. And, as with the parentheses
    rewrite, it is only offered when the whole result passes: a deny must
    leave a way forward or it is worse than the prompt it replaced."""
    edits = []
    counter = 0
    index = command.find("$((")
    while index != -1:
        try:
            body, end = _scan_arithmetic(command, index + 3)
        except Unsupported:
            return None
        if "$(" not in body:
            index = command.find("$((", end)
            continue
        if not _unquoted_at(command, index):
            return None
        start = max(command.rfind(";", 0, index), command.rfind("\n", 0, index)) + 1
        prefix = command[start:index]
        if any(c in ARITHMETIC_HOIST_PREFIX_REFUSED for c in prefix):
            return None
        words = prefix.split()
        if words and words[0] in SHELL_STRUCTURE_WORDS:
            return None
        assignments = []
        rewritten = ""
        cursor = 0
        j = body.find("$(")
        while j != -1:
            try:
                inner, inner_end = _scan_substitution(body, j + 2)
            except Unsupported:
                return None
            counter += 1
            name = f"love_hoisted_{counter}"
            if name in command:
                return None
            assignments.append(f"{name}=$({inner})")
            rewritten += body[cursor:j] + name
            cursor = inner_end
            j = body.find("$(", cursor)
        rewritten += body[cursor:]
        if not _arithmetic_is_inert(rewritten):
            return None
        edits.append((start, assignments, index, end, "$((" + rewritten + "))"))
        index = command.find("$((", end)
    if not edits:
        return None
    result = ""
    cursor = 0
    for start, assignments, span_start, span_end, text in edits:
        lead = command[start:span_start]
        gap = lead[:len(lead) - len(lead.lstrip())]
        result += (command[cursor:start] + gap + "; ".join(assignments) + "; "
                   + lead.lstrip() + text)
        cursor = span_end
    result += command[cursor:]
    try:
        if not is_safe(result, safe_verbs, safe_exact_commands):
            return None
    except Unsupported:
        return None
    return result


# A plain two-path `cp` standing as its own statement: start of the command or
# after a separator, then exactly two plain words, then the end or another
# separator. A path word holds no quote, dollar, glob or leading dash, so what
# is matched is exactly what the shell would hand cp.
CP_PLAIN_RE = re.compile(
    r"(^|[;&|]\s*)cp\s+([A-Za-z0-9_./][A-Za-z0-9_./-]*)\s+([A-Za-z0-9_./][A-Za-z0-9_./-]*)(?=\s*(?:$|[;&|]))"
)


def cp_plain_as_cat(command, safe_verbs, safe_exact_commands):
    """For a command whose `cp SRC DEST` copies are the only thing asking,
    the same command with each written `cat SRC > DEST`; otherwise None.

    `cp` has no rule beyond copies wholly inside Claude's own temp folders,
    because a copy out of anywhere into a folder this hook reads freely would
    get round every read prompt. But `cat SRC > DEST` is already approved
    wherever the reader may read SRC and the redirect may land at DEST - so
    a peer's `cp firebase.json <scratchpad>/fb1.json` asked the human for a
    copy the guard would have run unasked spelled the other way.

    Only offered when the cat form passes as a whole, so nothing becomes
    readable that was not already: this never widens what cat may read or
    where a redirect may write, it only names the spelling that is already
    approved.

    The two write the same bytes. The differences are kept out rather than
    argued: a flag (-r, -p, ...) changes what cp does, so a flagged copy is
    not matched; and `cp FILE DIR` lands inside the folder where a redirect
    would fail, so a destination that is a folder, or is written as one, is
    refused. Mode bits can differ - cp gives a new file the source's mode,
    a redirect the default - which matters for nothing a copy into scratch
    space is for."""
    matches = list(CP_PLAIN_RE.finditer(command))
    if not matches:
        return None
    for match in matches:
        dest = match.group(3)
        if dest.endswith("/") or os.path.isdir(dest):
            return None
    rewritten = CP_PLAIN_RE.sub(
        lambda m: m.group(1) + "cat " + m.group(2) + " > " + m.group(3), command
    )
    # main() refuses a line of `cat` over this repo's own sources before the
    # allow decision is reached, so is_safe alone would approve a rewording
    # that main would then deny - and a deny pointing at a denied command is
    # worse than the prompt.
    if cat_js_source_function_names(rewritten) is not None:
        return None
    try:
        if not is_safe(rewritten, safe_verbs, safe_exact_commands):
            return None
    except Unsupported:
        return None
    return rewritten


# The finishing command that files a commit under a named command. It can
# never be granted - it takes arguments and runs the whole gate, which reaches
# code-running and folder-deleting steps - yet the instructions name it as the
# way to finish after a named change, so every agent following them asked the
# human. Its two halves are each granted on their own.
FINISH_BASELINE_RE = re.compile(
    r"^node scripts/ai\.mjs ai_finish_baseline_command_args (\S+) (\S+) (\S+)"
)


def finish_baseline_split(command, safe_verbs, safe_exact_commands):
    """For `ai_finish_baseline_command_args <baseline> <fn> <args>`, the same
    command with the call swapped for the granted commit half,
    `ai_git_command_args <fn> <args>`, keeping whatever followed it; otherwise
    None.

    The gate half is left for a separate call rather than chained on, because
    it runs for half an hour or more and belongs in the background. What the
    swap loses is the report of files peers moved since <baseline>, which the
    deny reason hands back as a plain git command. Offered only when the
    reworded command passes on its own."""
    match = FINISH_BASELINE_RE.match(command)
    if not match:
        return None
    rewritten = (
        "node scripts/ai.mjs ai_git_command_args "
        + match.group(2) + " " + match.group(3) + command[match.end():]
    )
    try:
        if not is_safe(rewritten, safe_verbs, safe_exact_commands):
            return None
    except Unsupported:
        return None
    return {"rewritten": rewritten, "baseline": match.group(1)}


def tokens_text(tokens):
    """`tokens` spelled back as one line a person can read: separators become
    themselves again and a substitution reads as `$(...)`. For a reason only -
    the original quoting is gone, so this is never run."""
    words = []
    for token in tokens:
        if token in SEPARATORS:
            words.append(token[len(_SEP):])
        else:
            words.append(token.replace(SUBSTITUTION_PLACEHOLDER, "$(...)"))
    return " ".join(" ".join(words).split())


def block_inner_pieces(group):
    """The token lists a for/while/until/if block runs, so the part at fault
    can be found inside it rather than blaming the keyword that opens it.

    A `for` over literal words is expanded exactly as check_for_loop expands
    it, so `node scripts/ai.mjs $g` is reported as the function `$g` stood
    for. Every other block is flattened: its condition and branches become
    one statement list, which is all the search needs - it only asks which
    command fails, never what the block means."""
    if group[0] == "for":
        if SEP_SEMI not in group or "do" not in group:
            return []
        list_end = group.index(SEP_SEMI)
        body_start = group.index("do") + 1
        body = group[body_start:-1]
        expansions = for_loop_expansions(group[1], group[3:list_end], body)
        if expansions is not None:
            return expansions
        return [body]
    inner = []
    depth = 0
    for j in range(1, len(group) - 1):
        token = group[j]
        keyword = block_keyword(group, j)
        if keyword in BLOCK_OPENERS:
            depth += 1
        elif keyword in BLOCK_CLOSERS:
            depth -= 1
        if depth == 0 and keyword in ("then", "elif", "else", "do"):
            inner.append(SEP_SEMI)
            continue
        inner.append(token)
    return [inner]


def untrusted_in_tokens(tokens, safe_verbs, safe_exact_commands):
    """The first statement in `tokens` that check_statements refuses, looking
    inside blocks, as (words, why); None when every statement passes."""
    try:
        groups = split_blocks(tokens)
    except Unsupported as e:
        return (None, str(e))
    for group in groups:
        if not group:
            continue
        try:
            ok = check_statements(group, safe_verbs, safe_exact_commands)
            why = None
        except Unsupported as e:
            ok = False
            why = str(e)
        if ok:
            continue
        if group[0] in ("for", "while", "until", "if"):
            for inner in block_inner_pieces(group):
                found = untrusted_in_tokens(inner, safe_verbs, safe_exact_commands)
                if found is not None:
                    return found
        return (group, why)
    return None


def untrusted_piece(command, safe_verbs, safe_exact_commands, outer_vars=None):
    """The first part of `command` that is_safe refuses, as (words, why), or
    None when no single part can be blamed.

    Advice only: nothing here decides anything. It walks the same tokenizer and
    the same per-statement check is_safe does, one statement at a time, so the
    part it names is the part that actually failed - not a guess from the
    text. `words` is None when the command did not parse at all, and `why` is
    then the tokenizer's own complaint; `why` is None for a part that parsed
    but carries a verb or shape nothing allows.

    A `$(...)` that fails is followed inside, because the outer complaint -
    "command substitution" - names nothing a caller can change, while the
    inner command it ran is exactly the thing to reword. Blocks are followed
    inside for the same reason: "`for` has no allow rule" was the commonest
    piece named before they were, and no loop is ever refused for its
    keyword."""
    ("Measured 2026-10-08 over a week of logged prompts: 1180 of 1258 asks "
     "gave one shared reason, 'carries chained or unparsed content', that "
     "named no part of the command. A reason shared by every command cannot "
     "tell a caller which piece to change, so it was reworded by guessing or "
     "sent to the human.")
    vars_here = dict(outer_vars or {})
    vars_here.update(_literal_var_map(command))
    failed_inner = []

    def subst_validator(inner):
        try:
            ok = is_safe(inner, safe_verbs, safe_exact_commands, vars_here)
        except Unsupported:
            ok = False
        if not ok and not failed_inner:
            failed_inner.append(inner)
        return ok

    try:
        tokens = tokenize(command, subst_validator, vars_here)
    except Unsupported as e:
        inner_found = None
        if failed_inner:
            inner_found = untrusted_piece(failed_inner[0], safe_verbs, safe_exact_commands, vars_here)
            if inner_found is not None and inner_found[0] is not None:
                return inner_found
        # A loop body read with its variable unfilled (`wc -c <$f`) fails on
        # a spelling the loop's own allow reads fine once the list word is put
        # in, so read the written-out loop before settling for "unreadable".
        unrolled = for_loop_unrolled_text(command)
        if unrolled is not None and unrolled != command:
            found = untrusted_piece(unrolled, safe_verbs, safe_exact_commands, vars_here)
            if found is not None and found[0] is not None:
                return found
        if inner_found is not None:
            return inner_found
        return (None, str(e))
    return untrusted_in_tokens(tokens, safe_verbs, safe_exact_commands)


COMMAND_BUILDING_VERBS = ("xargs", "sh", "bash", "eval", "env", "exec", "parallel")


def edit_safe_twin_reason(words, safe_verbs):
    """When `words` is `node <dispatcher> <name>` and <name> is ungranted but
    has a granted, checked twin, the sentence that sends Claude to the twin;
    else "".

    A dangerous writer keeps its checked twin under `<name>_edit_safe`; a
    `_multiple` has none of its own, so its single form's twin is the one to
    name, called once per name."""
    if len(words) < 3 or words[0] != "node" or not dispatcher_script_is(words[1]):
        return ""
    name = words[2]
    try:
        if verb_of(words[:3]) in safe_verbs:
            return ""
    except (IndexError, Unsupported):
        return ""
    single = name[: -len("_multiple")] if name.endswith("_multiple") else name
    for twin in (name + "_edit_safe", single + "_edit_safe"):
        try:
            twin_verb = verb_of([words[0], words[1], twin])
        except (IndexError, Unsupported):
            continue
        if twin_verb in safe_verbs:
            each = " once per name" if single != name and twin == single + "_edit_safe" else ""
            return (
                f"`{name}` holds no grant, and should not: it can write "
                f"anything. Call `node scripts/ai.mjs {twin}`{each} instead - it "
                "is granted, and writes only an edit its check proves cannot "
                "change anything dangerous, else it writes nothing and says "
                f"why. If it refuses an edit you still need, hand the human "
                f"`! node scripts/r.mjs {name} ...` to run themselves."
            )
    return ""


def find_edit_safe_twin_reason(command, safe_verbs):
    """The first statement of `command` that edit_safe_twin_reason redirects,
    as that reason; else None."""
    for words in statements_words(command):
        reason = edit_safe_twin_reason(words, safe_verbs)
        if reason:
            return reason
    return None


def find_js_to_temp_copy(command):
    """The function name when a statement of `command` is a plain
    `cp js/<name>.mjs scripts/temp/...` (relative or under REPO_ROOT), which
    function_temp_write does unasked; else None."""
    js_prefixes = ("js/", REPO_ROOT + "/js/")
    temp_prefixes = ("scripts/temp/", REPO_ROOT + "/scripts/temp/")
    # A loop is read written out as well, because `js/$n.mjs` names no function
    # until the list word is put in, and the loop would otherwise ask the human.
    texts = [command]
    unrolled = for_loop_unrolled_text(command)
    if unrolled is not None:
        texts.append(unrolled)
    for text in texts:
        for words in statements_words(text):
            if len(words) != 3 or words[0] != "cp":
                continue
            source, target = words[1], words[2]
            if not target.startswith(temp_prefixes):
                continue
            for prefix in js_prefixes:
                if source.startswith(prefix) and source.endswith(".mjs"):
                    name = source[len(prefix):-len(".mjs")]
                    if FUNCTION_NAME_TEXT.match(name):
                        return name
    return None


def js_to_temp_copy_deny_reason(name):
    return (
        f"Copying a function's file into scripts/temp has a named command "
        f"that needs no prompt: `node scripts/ai.mjs function_temp_write "
        f"{name}` writes scripts/temp/{name}.mjs. Edit the draft there, then "
        f"promote it with `node scripts/ai.mjs function_overwrite_from_temp_edit_safe {name}`. "
        f"For several, a `for` over the written names runs it unasked too."
    )


def find_js_text_replace(command):
    """The function name when a statement of `command` is
    `node <dispatcher> file_text_replace_once js/<name>.mjs ...`, whose edit
    the draft-and-promote route makes unasked; else None."""
    js_prefixes = ("js/", REPO_ROOT + "/js/")
    for words in statements_words(command):
        if (
            len(words) >= 4
            and words[0] == "node"
            and dispatcher_script_is(words[1])
            and words[2] == "file_text_replace_once"
        ):
            for prefix in js_prefixes:
                source = words[3]
                if source.startswith(prefix) and source.endswith(".mjs"):
                    name = source[len(prefix):-len(".mjs")]
                    if FUNCTION_NAME_TEXT.match(name):
                        return name
    return None


PREVIEW_PICTURE_SUFFIXES = (".jpg", ".jpeg", ".png")


def find_ffmpeg_preview(command):
    """True when a statement of `command` is an ffmpeg writing a picture into
    a scratch place (`$S/...`, a scratchpad, /tmp) - a picture made only to be
    looked at, which the Read tool or a granted function gives unasked. An
    ffmpeg writing anywhere else is a real render and still goes to the human.

    A bare picture name after `cd <scratch>` lands in that scratch place too,
    so the folder a `cd` moved to is carried along to the ffmpeg behind it."""
    folder = ""
    for words in statements_words(command):
        plain = list(words)
        while plain and ASSIGN_RE.match(plain[0]):
            plain = plain[1:]
        if len(plain) == 2 and plain[0] == "cd":
            folder = os.path.join(folder, plain[1])
            continue
        if len(plain) < 3 or plain[0] != "ffmpeg":
            continue
        out = plain[-1]
        if not out.startswith("$"):
            out = os.path.normpath(os.path.join(folder, out))
        scratch = out.startswith("$S/") or out.startswith("/tmp/") or "scratchpad" in out
        if scratch and out.lower().endswith(PREVIEW_PICTURE_SUFFIXES):
            return True
    return False


def ffmpeg_preview_deny_reason():
    return (
        "ffmpeg holds no grant, because it can write any file and read from "
        "the network. A picture made only to look at needs neither: open each "
        "picture with the Read tool (it shows images, and asks nobody); for a "
        "glance over a whole video in Downloads, `node scripts/ai.mjs "
        "downloads_video_frames_sheet_write \"<name>.mp4\"` writes a sheet of "
        "frames and answers its path to Read; for chosen moments of one, "
        "`node scripts/ai.mjs downloads_video_frames_at_write \"<name>.mp4\" "
        "16,18,20` (seconds, comma-joined). A real render goes through a "
        "committed ffmpeg_* function, or hand the human a `!` line."
    )


def find_ffmpeg_band_loudness(command):
    """True when a statement of `command` is an ffmpeg measuring how loud a
    band of pitches is (a bandpass filter feeding astats) - the reading the
    granted audio_band_loudness_tenths gives unasked."""
    for words in statements_words(command):
        plain = list(words)
        while plain and ASSIGN_RE.match(plain[0]):
            plain = plain[1:]
        if not plain or plain[0] != "ffmpeg":
            continue
        for word in plain:
            if "bandpass" in word and "astats" in word:
                return True
    return False


def find_ffmpeg_echo_tail(command):
    """True when a statement of `command` is an ffmpeg putting an echo on a
    recording (an aecho filter) - the ending the granted
    audio_wav_tail_echo_write writes unasked."""
    for words in statements_words(command):
        plain = list(words)
        while plain and ASSIGN_RE.match(plain[0]):
            plain = plain[1:]
        if not plain or plain[0] != "ffmpeg":
            continue
        for word in plain:
            if "aecho" in word:
                return True
    return False


def find_lyric_video_upload(command):
    """True when a statement of `command` runs youtube_studio_upload_private
    on a lyric video - the upload the granted
    youtube_studio_upload_private_lyric_video makes unasked."""
    for words in statements_words(command):
        plain = list(words)
        while plain and ASSIGN_RE.match(plain[0]):
            plain = plain[1:]
        if len(plain) < 5 or plain[0] != "node" or plain[1] != "scripts/ai.mjs":
            continue
        if plain[2] != "youtube_studio_upload_private":
            continue
        if plain[-1].endswith(" (BSB) lyric video.mp4"):
            return True
    return False


def lyric_video_upload_deny_reason():
    return (
        "A lyric video's private upload is already approved, and it names "
        "the channel itself: `node scripts/ai.mjs "
        "youtube_studio_upload_private_lyric_video \"<file_path>\"` - a whole "
        "path ending in (BSB) lyric video.mp4, e.g. `node scripts/ai.mjs "
        "youtube_studio_upload_private_lyric_video \"/home/j/Downloads/"
        "Psalm_119_Beth (BSB) lyric video.mp4\"`."
    )


def find_lyric_video_described(command):
    """True when a statement of `command` runs youtube_video_described_write
    for a lyric video - the write the granted
    youtube_video_described_write_private_lyric_video makes unasked while the
    video is still private."""
    for words in statements_words(command):
        plain = list(words)
        while plain and ASSIGN_RE.match(plain[0]):
            plain = plain[1:]
        if len(plain) < 5 or plain[0] != "node" or plain[1] != "scripts/ai.mjs":
            continue
        if plain[2] != "youtube_video_described_write":
            continue
        if plain[-1].endswith(" (BSB) lyric video.mp4"):
            return True
    return False


def lyric_video_described_deny_reason():
    return (
        "A private lyric video's title and description are already approved: "
        "`node scripts/ai.mjs youtube_video_described_write_private_lyric_video "
        "<video_id> \"<file_path>\"`, with the same two arguments. It refuses a "
        "video that is not private or not on the lyric video channel; only "
        "then hand the human a `!` line for youtube_video_described_write, "
        "because that one changes what viewers already see."
    )


def find_youtube_video_delete(command):
    """True when a statement of `command` runs youtube_video_delete on one
    video - the delete the granted
    youtube_video_delete_replaced_private_lyric_video makes unasked when a
    newer private copy of the same song stands in for it."""
    for words in statements_words(command):
        plain = list(words)
        while plain and ASSIGN_RE.match(plain[0]):
            plain = plain[1:]
        if len(plain) != 4 or plain[0] != "node" or plain[1] != "scripts/ai.mjs":
            continue
        if plain[2] == "youtube_video_delete":
            return True
    return False


def youtube_video_delete_deny_reason():
    return (
        "Deleting a video is for good, so the open delete holds no grant. "
        "Deleting a private lyric video that a newer private upload of the "
        "same song replaces is already approved: `node scripts/ai.mjs "
        "youtube_video_delete_replaced_private_lyric_video <video_id_old> "
        "<video_id_new>`. It refuses unless both are private on the lyric "
        "video channel, carry the same title, and the old one was uploaded "
        "first. If the new one is already public, the human's no-argument "
        "`youtube_lyric_videos_copies_delete` clears the old copy; hand them "
        "that `!` line rather than this one."
    )


GREP_LIST_WHILE_READ_RE = re.compile(
    r"\bgrep\b[^|;&]*\s-[a-zA-Z]*l[a-zA-Z]*\b[^|;&]*\|\s*while\s+read\b"
)


def find_grep_list_while_read(command):
    """True when `command` lists files with grep -l and walks them with a
    `while read` loop - a loop the guard can never approve, since read holds
    no rule, and one grep answers the same question with the file name in
    front of each match."""
    return GREP_LIST_WHILE_READ_RE.search(command) is not None


AI_RESULT_NEWEST_RE = re.compile(
    r"\bls\s+(?:-[a-zA-Z]*\s+)*-[a-zA-Z]*t[a-zA-Z]*\b[^|;&]*ai_result_"
)


def find_ai_result_newest(command):
    """True when `command` lists the dispatcher's filed answers newest first
    (`ls -t gitignore/ai_result_*`) to find the one a call just wrote - which
    picks up a peer's answer whenever a peer finished in between."""
    return AI_RESULT_NEWEST_RE.search(command) is not None


def ai_result_newest_deny_reason():
    return (
        "The newest gitignore/ai_result_*.json is whoever finished last, and "
        "peers write there all the time - so `ls -t ... | head -1` can hand "
        "back a peer's answer, and a wrong reading looks exactly like a right "
        "one. Every `node scripts/ai.mjs` call prints the path of its own "
        "filed answer on its last line: run each call as its own Bash call "
        "and read that path (or read the answer it prints, which is whole "
        "when short). Never send the call to /dev/null and then go looking "
        "for what it wrote."
    )


def grep_list_while_read_deny_reason():
    return (
        "A `grep -l ... | while read f` loop is approved when everything in "
        "its body is, and something in this one's body holds no rule. One "
        "grep often does the same unasked: grep over several "
        "files already puts each file's name in front of what it found, e.g. "
        "`grep -a -o -m1 '<pattern>' <folder>/*` for the first match in each "
        "file, or `grep -a -c '<pattern>' <folder>/*` for a count. If the body "
        "needs more than grep, `for f in <folder>/*; do ...; done` over "
        "approved verbs is approved too."
    )


def ffmpeg_band_loudness_deny_reason():
    return (
        "ffmpeg holds no grant, because it can write any file and read from "
        "the network. A band's loudness a tenth of a second at a time is "
        "already approved: `node scripts/ai.mjs audio_band_loudness_tenths "
        "<path_audio> <seconds_start> <seconds_length> <hertz_center> "
        "<hertz_width>` - a whole path ending in .wav or .mp4, then plain "
        "numbers, e.g. `node scripts/ai.mjs audio_band_loudness_tenths "
        "/home/j/Downloads/Psalm_119_He.wav 2.5 3 550 800`. Each reading's "
        "second counts from the start you gave."
    )


def ffmpeg_echo_tail_deny_reason():
    return (
        "ffmpeg holds no grant, because it can write any file and read from "
        "the network. An echo ringing out at the end of a song is already "
        "approved: `node scripts/ai.mjs audio_wav_tail_echo_write <path_wav> "
        "<seconds_cut> <seconds_fade_start>` - a whole path ending in .wav, "
        "then plain numbers, e.g. `node scripts/ai.mjs "
        "audio_wav_tail_echo_write /home/j/Downloads/Psalm_119_Beth.wav "
        "77.95 79.7`. It writes `<name> echo tail.wav` next to the song and "
        "never overwrites; the echo itself is fixed in that function, so a "
        "different echo is an edit there, not an argument."
    )


def js_text_replace_deny_reason(name):
    return (
        f"A text replace in a function's file holds no grant, because it can "
        f"write anything. The same edit goes through unasked in three calls: "
        f"`node scripts/ai.mjs function_temp_write {name}`, then the Edit tool "
        f"on scripts/temp/{name}.mjs, then `node scripts/ai.mjs "
        f"function_overwrite_from_temp_edit_safe {name}`, which writes it only "
        f"if its check proves the edit cannot change anything dangerous."
    )


# Programs that hold no rule because some of their forms change things, but
# whose one reading form a granted function runs unasked - so the hint names
# that function instead of the generic "run it sandboxed". Only the text of a
# hint: nothing here decides what is approved. A renamed function is not
# followed here, so the guard cases pin each name the hint gives.
GRANTED_READER_FOR_VERB = {
    "crontab": "crontab_list",
    "tmux": "tmux_sessions_list",
}


FIND_EXEC_SHELL_PRINT_VERBS = {"echo", "printf", "head", "tail", "cat"}


def find_exec_shell_is(words):
    """True iff `words` is a find whose -exec/-execdir runs `sh -c SCRIPT`
    with every statement of SCRIPT a printer (echo, head, cat, ...). Only
    then is head's own `==> FILE <==` header the known rewording; a script
    that does anything else has no twin to send the agent to."""
    if words[:1] != ["find"]:
        return False
    for i, w in enumerate(words[:-3]):
        if (w in ("-exec", "-execdir") and words[i + 1] in SHELL_PROGRAMS
                and words[i + 2] == "-c"):
            pieces = [p.split() for p in re.split(r"[;\n]|&&", words[i + 3])]
            pieces = [p for p in pieces if p]
            return bool(pieces) and all(
                p[0] in FIND_EXEC_SHELL_PRINT_VERBS for p in pieces)
    return False


def untrusted_piece_hint(words, safe_verbs):
    """One sentence on how to reword the refused part `words`, or "" when
    there is nothing better to say than its name."""
    plain = time_assignments_first(list(words))
    while plain and ASSIGN_RE.match(plain[0]):
        plain = plain[1:]
    if not plain:
        return ""
    skip = xargs_wrapper_skip(plain)
    if skip:
        plain = plain[skip:]
    if skip and plain[0] == "sed":
        return (
            "`xargs sed` asks even for a safe sed, because the file names "
            "arrive on input and one starting with `-` (like `-i`) would "
            "become a flag. `xargs head -n 40` or `xargs cat` runs unasked, "
            "or spell the files out after the sed."
        )
    if find_exec_shell_is(plain):
        return (
            "`find -exec sh -c` hands a shell a script no rule can read. "
            "`find … -exec head -c 400 {} +` or `find … | xargs head -c 400` "
            "runs unasked, and head prints a `==> FILE <==` line before each "
            "file by itself."
        )
    if xargs_git_read_is(plain):
        return (
            "`xargs` hands git a word read at run time, and a line opening "
            "with `--output=FILE` would make git write that file. Run what "
            "comes before the pipe as its own call, then the git command with "
            "the hash written in (`git show 1a2b3c^:js/x.mjs`) - that runs "
            "unasked."
        )
    if xargs_ps_is(plain):
        return (
            "`xargs` builds a command from words read at run time, so it has "
            "no allow rule. Hand ps the number with a substitution instead - "
            "`ps -o pid,cmd -p $(ps -o ppid= -p 1234)` runs unasked."
        )
    if plain[0] in COMMAND_BUILDING_VERBS:
        return (
            f"`{plain[0]}` runs a command it puts together at run time, so no "
            "rule can vouch for what it runs. Spell the commands out, loop "
            "over literal words with `for`, or write a scripts/temp script "
            "and run it sandboxed."
        )
    if plain[0] == "sed":
        return (
            "A `sed` is allowed only as `sed [-n] [-e] SCRIPT FILE...`: no "
            "-i, no second -e, '/' as the only delimiter, and SCRIPT either "
            "s/// substitutions or address p/d commands, joined by ';' with "
            "no space after it. Reshape it to that, or pipe two seds."
        )
    try:
        verb = verb_of(plain)
    except (IndexError, Unsupported):
        return ""
    if verb not in safe_verbs:
        if len(plain) >= 3 and plain[0] == "node" and plain[1] in AI_DISPATCHER_SCRIPTS:
            twin_reason = edit_safe_twin_reason(plain, safe_verbs)
            if twin_reason:
                return twin_reason
            return (
                f"`{plain[2]}` holds no grant. First try granting it yourself "
                "with `node scripts/ai.mjs permission_grant_add_auto "
                f"{plain[2]}`, as its own Bash call: that needs no human and "
                "refuses anything unsafe. Only if it refuses, run the command "
                "as its own Bash call, so the rest needs no human."
            )
        if verb == "curl":
            hosts = ", ".join(sorted(CURL_READ_HOSTS))
            return (
                "`curl` runs unasked only as a plain read: https to one of "
                f"{hosts}; flags only from -s -S -i -I -f -L -A -o -w -H -m "
                "--retry; and -o naming /dev/null or a WHOLE path inside your "
                "scratchpad (a path relative to an earlier `cd` is not "
                "followed, so write it in full)."
            )
        granted_reader = GRANTED_READER_FOR_VERB.get(verb)
        if granted_reader:
            return (
                f"`{verb}` has no allow rule, because its other forms change "
                "things. Its reading form is granted under a name and runs "
                f"unasked: `node scripts/ai.mjs {granted_reader}`, as its own "
                "Bash call."
            )
        if verb == "tee":
            return (
                "`tee` has no allow rule, because it writes files. Write each "
                "copy with its own redirect instead - `CMD >> FILE` once per "
                "file, or print the text again for the second one. A `>`/`>>` "
                "into your scratchpad or scripts/temp/ runs unasked."
            )
        if verb in CHROME_VERBS and "--screenshot" in " ".join(plain):
            return (
                "Chrome run from the shell takes any flag and any address, so "
                "it has no allow rule. Take the picture with the named "
                "command, which runs unasked: `node scripts/ai.mjs "
                "playwright_url_screenshot <url> <png path> <width> <height>` "
                "- the path in the scratchpad or gitignore/ (`s screenshot` "
                "lists the clicking and waiting variants)."
            )
        if verb == "unshare" and any("python" in w for w in plain):
            return (
                "`unshare --net` takes the network away and nothing else, so "
                "python inside it can still write any file. Run it read-only "
                "with bwrap instead - this form runs unasked: `bwrap --ro-bind "
                "/usr /usr --symlink usr/bin /bin --symlink usr/lib /lib "
                "--symlink usr/lib64 /lib64 --ro-bind "
                "/home/j/a/user/venv_speech /home/j/a/user/venv_speech "
                "--ro-bind /home/j/a/repos/love /home/j/a/repos/love --proc "
                "/proc --dev /dev --tmpfs /tmp --unshare-all --chdir "
                "/home/j/a/repos/love/scripts/py -- "
                "/home/j/a/user/venv_speech/bin/python ../temp/<name>.py "
                "[arg ...]` (what it may mount: is_safe_bwrap_python)."
            )
        if verb in ("mkdir", "rm", "mv"):
            return (
                f"`{verb}` runs unasked only on WHOLE paths inside your "
                "scratchpad. A path relative to an earlier `cd`, or one "
                "built from a variable like `$S`, is not followed, so write "
                "each one in full from /tmp/claude-…, and drop the `cd`."
            )
        return (
            f"`{verb}` has no allow rule. Run the other parts as their own "
            "call; for this one, an already-allowed verb or a scripts/temp "
            "script run sandboxed usually does the same job."
        )
    return (
        f"`{verb}` is allowed, but not in this form (an option that writes a "
        "file, runs a command, or deletes). Drop that option, or run this "
        "part as its own call."
    )


RELATIVE_REDIRECT_RE = re.compile(r"(?<![0-9&>])>>?\s*(?![/&~$])[A-Za-z0-9_.]")


# A file fed in with `<` whose path starts with a plain word (so not a `$VAR`
# the agent may not have set, not a `$(...)`, not /dev/), and is held up only
# by a loop variable further along - `< js/app_code_lesson_$f.mjs`. Passing the
# same path as an argument reads identically and runs unasked.
# A target opening on the variable itself (`< $d/$f`) gets the same advice:
# that is the spelling the tokenizer cannot vouch for, since the value could
# be /dev/tcp/..., and as an argument it is read as a plain file.
FED_IN_REPO_FILE_RE = re.compile(r"(?<!<)<\s*(?:(?!/dev/)[A-Za-z0-9_.][A-Za-z0-9_./-]*)?\$[A-Za-z_]")


def unread_hint(why, command):
    """How to reword a command the tokenizer could not read, chosen by the
    construct it stopped on; "" when there is nothing specific to say."""
    if "<(" in command and "'<'" in why:
        return (
            "`<(...)` runs a command this hook cannot see. Write each side "
            "to a file in the scratchpad first, then compare the files."
        )
    if "<<" in command and "'<'" in why:
        return (
            "A heredoc hides what it feeds in. Create the file with the "
            "Write tool, then pass its path."
        )
    if "'<'" in why and FED_IN_REPO_FILE_RE.search(command) and "<>" not in command:
        return (
            "Pass the file as an argument instead of feeding it in with `<`: "
            "`wc -l FILE`, `grep x FILE` and the like read it themselves, and "
            "a `$var` in the path is fine that way. Give a count its own line "
            "rather than a `$(...)` inside an echo."
        )
    if "'>'" in why and RELATIVE_REDIRECT_RE.search(command):
        return (
            "The output goes to a bare file name, and this hook checks the "
            "path as written - it never follows `cd`. Write the whole "
            "path (the session scratchpad or scripts/temp/), with no `cd` "
            "in front."
        )
    if "'>'" in why:
        return (
            "Send output only to /dev/null, the session scratchpad, or "
            "scripts/temp/ - or drop the redirect and read the printed result."
        )
    if "'&'" in why:
        return "Run it with the Bash tool's run_in_background instead of a trailing `&`."
    if "'('" in why or "')'" in why or "'{'" in why:
        return (
            "A `( ... )` subshell or `{ ...; }` group is not read. Drop the "
            "grouping, or split it into separate calls."
        )
    if "quote" in why:
        return "A quote is never closed."
    return ""


SCRIPT_FILE_AWK_WORD_RE = re.compile(r"(?:^|[|;&(]\s*)[gmn]?awk\b")


SCRIPT_FILE_FLOORS = (
    ("awk", lambda line: find_awk_text_tool(line) is not None
        or SCRIPT_FILE_AWK_WORD_RE.search(line) is not None),
    ("an in-place edit", lambda line: bool(find_in_place_edit(line))),
    ("node -e", lambda line: bool(find_raw_node_eval(line))),
    ("python -c", lambda line: bool(find_python_eval(line))),
    ("a heredoc file write", lambda line: bool(find_heredoc_file_write(line))),
    ("raw git add/commit", lambda line: find_git_commit_write(line) is not None),
    ("a non-ai.mjs script", lambda line: bool(find_non_ai_scripts_invocation(line))),
    ("a code-running function", lambda line: bool(find_denied_dispatcher_function(line))),
)

SCRIPT_FILE_BYTES_MAX = 200000

SCRIPT_FILE_AI_FN_RE = re.compile(r"\bscripts/ai\.mjs\s+([a-z0-9_]+)")


def script_file_path(words, command):
    """The file a `bash FILE` / `sh FILE` piece runs, as a path to read, or
    None when the piece is not that shape or names nothing readable. A
    leading `$VAR` is resolved from the command's own literal assignments,
    the same map the scratchpad redirect check uses."""
    plain = list(words)
    while plain and ASSIGN_RE.match(plain[0]):
        plain = plain[1:]
    if len(plain) < 2 or plain[0] not in ("bash", "sh") or plain[1].startswith("-"):
        return None
    path = plain[1]
    m = VAR_PREFIX_RE.match(path)
    if m:
        value = _literal_var_map(command).get(m.group(1))
        if value is None:
            return None
        path = value + m.group(2)
    if not os.path.isabs(path):
        path = os.path.join(os.getcwd(), path)
    if not os.path.isfile(path):
        return None
    return path


def script_file_note(words, command):
    """What the script file a `bash FILE` piece runs holds, as sentences to
    append to the ask, or "" when there is no file to read.

    A prompt for `bash FILE` showed only those two words, so the human
    approved contents they never saw - measured 2026-10-08, a scratchpad
    script ran awk, which this hook denies outright when typed, and the
    prompt said nothing of it. Advice only: the decision is unchanged, the
    file is read and never run, and each line is checked alone, so a line
    inside a loop is judged out of its loop."""
    try:
        path = script_file_path(words, command)
        if path is None or os.path.getsize(path) > SCRIPT_FILE_BYTES_MAX:
            return ""
        with open(path, encoding="utf-8", errors="replace") as f:
            lines = f.read().splitlines()
    except Exception:
        return ""
    denied = []
    for number, line in enumerate(lines, 1):
        text = line.strip()
        if not text or text.startswith("#"):
            continue
        for name, floor in SCRIPT_FILE_FLOORS:
            try:
                hit = floor(text)
            except Exception:
                hit = False
            if hit:
                denied.append(f"  line {number} ({name}): {text[:120]}")
                break
    functions = []
    for m in SCRIPT_FILE_AI_FN_RE.finditer("\n".join(lines)):
        if m.group(1) not in functions:
            functions.append(m.group(1))
    note = (
        f"\nThis hook never reads a script file, so approving runs all "
        f"{len(lines)} lines of {path} unseen."
    )
    if denied:
        note += " Lines this hook would DENY if typed alone:\n" + "\n".join(denied[:5])
        if len(denied) > 5:
            note += f"\n  ... and {len(denied) - 5} more"
    if functions:
        note += "\nRepo functions it calls: " + ", ".join(functions[:15])
    note += (
        "\nRun its steps as separate calls instead, so each is checked; make "
        "code edits with Edit or a named command."
    )
    return note


def untrusted_piece_advice(command, safe_verbs, safe_exact_commands):
    """The sentences naming what in `command` needs a look and how it might
    be reworded, or "" when nothing can be singled out. Appended to an ask
    reason; never changes a decision."""
    try:
        found = untrusted_piece(command, safe_verbs, safe_exact_commands)
    except Exception:
        return ""
    if found is None:
        return ""
    words, why = found
    if words is None:
        text = f"\nThe part this hook could not read: {why}."
        hint = unread_hint(why, command)
        if hint:
            return text + "\n" + hint
        return text + " Reword that part, or move the logic into a scripts/temp script run sandboxed."
    piece = tokens_text(words)
    if len(piece) > 200:
        piece = piece[:200] + " ..."
    text = f"\nThe part that is not allowed: {piece}"
    if why is not None:
        text += f"\n  (this hook could not read it: {why})"
    hint = untrusted_piece_hint(words, safe_verbs)
    if hint:
        text += "\n" + hint
    text += script_file_note(words, command)
    return text


def untrusted_piece_fix_known(command, safe_verbs, safe_exact_commands):
    """True when the part of `command` that is refused has a rewording known
    to run with no prompt, so the agent can be sent back to reword rather
    than the human asked. False when the fix is a grant only the human can
    give, or when nothing can be singled out."""
    try:
        found = untrusted_piece(command, safe_verbs, safe_exact_commands)
    except Exception:
        return False
    if found is None:
        return False
    words, why = found
    if words is None:
        return "quote" not in why and unread_hint(why, command) != ""
    plain = time_assignments_first(list(words))
    while plain and ASSIGN_RE.match(plain[0]):
        plain = plain[1:]
    if not plain:
        return False
    if plain[0] == "time":
        plain = plain[1:]
    if not plain:
        return False
    plain = plain[xargs_wrapper_skip(plain):]
    if len(plain) >= 3 and plain[0] == "node" and plain[1] in AI_DISPATCHER_SCRIPTS:
        return True
    # A scratchpad mkdir/rm/mv spelled through a variable holding a scratchpad
    # path: written out in full it runs unasked, so the agent is sent back to
    # write it out. The variable is not followed for approval, because it may
    # be set again, or not at all when what came before it failed.
    if plain[0] in ("mkdir", "rm", "mv"):
        var_map = _literal_var_map(command)
        for word in plain[1:]:
            m = VAR_PREFIX_RE.match(word)
            if m and var_map.get(m.group(1), "").startswith("/tmp/claude-"):
                return True
    # A shell under find -exec: head's own per-file header covers what these
    # are written for. Sending it back approves nothing.
    if find_exec_shell_is(plain):
        return True
    # tee is a redirect that also prints, so `>>` per file is its rewording.
    # Sending it back approves nothing: the redirect is judged on its own.
    if plain[0] == "tee":
        return True
    # xargs feeding git: the two-call rewording (look up, then the hash
    # written in) runs unasked. Sending it back approves nothing.
    if xargs_git_read_is(plain):
        return True
    # xargs feeding ps: `ps -p $(...)` reads the same and runs unasked.
    if xargs_ps_is(plain):
        return True
    # python under `unshare --net` can still write; the read-only bwrap form
    # is its rewording. Sending it back approves nothing.
    if plain[0] == "unshare" and any("python" in w for w in plain):
        return True
    # A headless Chrome screenshot has a granted named twin,
    # playwright_url_screenshot. Sending it back approves nothing.
    unwrapped_plain = _strip_timing_wrappers(plain)
    if unwrapped_plain[:1] and unwrapped_plain[0] in CHROME_VERBS and "--screenshot" in " ".join(plain):
        return True
    return plain[0] == "sed" or script_file_note(words, command) != ""


CHROME_VERBS = {"google-chrome", "google-chrome-stable", "chromium", "chromium-browser"}

XARGS_GIT_READ_SUBCOMMANDS = {"show", "log", "diff", "cat-file", "rev-parse", "blame"}


def xargs_ps_is(plain):
    """True iff `plain` is xargs whose command is ps: the `ps -p $(...)`
    rewording reads the same process list and runs unasked."""
    return bool(plain) and plain[0] == "xargs" and "ps" in plain


def xargs_git_read_is(plain):
    """True iff `plain` is `xargs ... git <read subcommand> ...`: one whose
    two-call rewording (look the hash up, then write it in) runs unasked.
    A writing subcommand (push, commit, ...) is left to the human."""
    if not plain or plain[0] != "xargs" or "git" not in plain:
        return False
    at = plain.index("git")
    return at + 1 < len(plain) and plain[at + 1] in XARGS_GIT_READ_SUBCOMMANDS


REWORD_DENY_LEAD = (
    "Reword this and run it again - the part named below has a spelling "
    "that runs with no prompt, so this comes back to you instead of going "
    "to the human."
)

GIT_MV_DECIDING_DENY_REASON = (
    "`git mv` runs unasked only for an ordinary move. It may not force, use a "
    "shell pattern or a variable, or touch `.claude` or the commands-only "
    "switch, because a move onto one of those would change what runs without "
    "asking. Those files are written by their own named commands, which a "
    "person sees."
)


GIT_REFLOG_READ_DENY_REASON = (
    "`git log -g` shows the same history as `git reflog` and runs unasked, with "
    "`-n`, `-C <folder>` and `--format` as usual. Use that instead. `git reflog` "
    "with words after it stays unapproved because some of its forms erase."
)


# A semicolon from another script standing where the shell wants `;` before a
# loop or `if` keyword. The shell does not read it as a separator, so the
# keyword becomes one more word and the command is broken before it runs.
# Seen with the Urdu `؛` ending a list of Urdu words. Refusing only sends the
# agent back to type `;`; it can never let anything run.
LOOKALIKE_SEMICOLON_RE = re.compile(r"([؛；;])\s*(?:do|then|done|fi|else|esac)\b")


def lookalike_semicolon_deny_reason(mark):
    return (
        f"The `{mark}` before the keyword is not the shell's `;` (U+"
        f"{ord(mark):04X}), so the shell reads the keyword as one more word "
        "and the command breaks. Type a plain `;` there and run it again."
    )


def git_reflog_read_is(command):
    """A reflog read has a twin that is already approved, so handing it back
    costs the agent one reword and costs the human nothing. The forms that
    change or erase are left alone, so they still reach the person."""
    for words in statements_words(command):
        tail = git_subcommand_tail(words, "reflog")
        if not tail:
            continue
        if tail[0] not in ("delete", "expire", "drop", "exists", "list", "write"):
            return True
    return False


def git_subcommand_tail(words, subcommand):
    """The words after git's own subcommand when it is the one named, else
    None. git's own options may stand first (`git -C . mv`, `git --no-pager mv`)
    and the prefix stripping does not reach every wrapper (`time git mv`), so
    git is looked for at any position and its options are walked past."""
    for at, word in enumerate(words):
        if word.split("/")[-1] != "git":
            continue
        i = at + 1
        while i < len(words):
            option = words[i]
            if option in ("-C", "-c", "--git-dir", "--work-tree", "--namespace"):
                i += 2
            elif option.startswith("-"):
                i += 1
            else:
                break
        if i < len(words) and words[i] == subcommand:
            return words[i + 1:]
    return None


def git_mv_touches_deciding(command):
    """A forced move replaces any file with any tracked file, so it could replace
    a hook or a granted function with no check reading the new contents. A word
    naming a deciding path anywhere in the chain counts, so `cd .claude` first
    is the same answer. A word the shell would change cannot be read, so it
    counts too, anywhere in the chain, because `cd .cl*` first would otherwise
    walk in unnamed. git accepts a long option cut short, so `--for` is --force."""
    texts = [command]
    unrolled = for_loop_unrolled_text(command)
    if unrolled is not None:
        texts.append(unrolled)
    statements = []
    for text in texts:
        statements.extend(statements_words(text))
    tails = [git_subcommand_tail(words, "mv") for words in statements]
    tails = [tail for tail in tails if tail is not None]
    if not tails:
        return False
    for words in statements:
        for word in words:
            if ".claude" in word or "commands_only" in word:
                return True
            if any(mark in word for mark in "$*?[`~"):
                return True
    for tail in tails:
        for word in tail:
            if word.startswith("--"):
                if len(word) > 2 and "--force".startswith(word):
                    return True
            elif word.startswith("-") and "f" in word:
                return True
    return False


CURL_HELPER_DENY_LEAD = (
    "This curl is not a plain read of a listed site, so it comes back to you "
    "instead of going to the human. Write a named function in js/ that fixes "
    "the site and the shape of the request in its code, and refuses any "
    "argument that does not fit; look at "
    "js/currency_php_per_usd_date_frankfurter.mjs for the shape. Then run "
    "`node scripts/ai.mjs permission_grant_add_auto <its name>` as its own "
    "Bash call, and it runs unasked from then on. For a real one-off that a "
    "function would not repay, tell the human why and give them the curl to "
    "run with `!`."
)


def refused_piece_is_curl(command, safe_verbs, safe_exact_commands):
    """True when the part of `command` that nothing approved is a curl.

    Asked only after the allow decision, so a plain read of a listed site, and
    a loop whose written-out reads are all plain, have already run. What is
    left would have asked the human, and a prompt shows its reason to the human
    alone, so the agent never learns the better way. Sending it back does
    nothing but deliver that: a function fixing one site and one shape of
    request, which can be read, reused and granted once, in place of a request
    that has to be read afresh every time.

    It only turns a prompt into a refusal, so it can never let anything run.
    The human can still run any curl themselves."""
    return refused_piece_program(command, safe_verbs, safe_exact_commands) == "curl"


def refused_piece_program(command, safe_verbs, safe_exact_commands):
    """The program the refused part of `command` runs, or None when no part can
    be singled out. It sees through a `$(...)`, which the deny floors cannot:
    they read a command with statements_words, and that yields nothing at all
    for a command holding one."""
    try:
        found = untrusted_piece(command, safe_verbs, safe_exact_commands)
    except Exception:
        return None
    if found is None:
        return None
    words, _why = found
    if words is None:
        return None
    plain = list(words)
    while plain and ASSIGN_RE.match(plain[0]):
        plain = plain[1:]
    while plain:
        skip = transparent_wrapper_skip(plain)
        if not skip:
            break
        plain = plain[skip:]
    if not plain:
        return None
    return os.path.basename(plain[0])


DISPATCHER_NAME_VARIABLE_DENY_REASON = (
    "This runs `node scripts/ai.mjs $name` over a name this hook cannot "
    "know - a variable, or a list from a glob or `$(...)` - and an allow rule "
    "matches written text, so no grant can ever cover it. Write the names "
    "out: run the listing as its own call, then run each name literally. A "
    "`for` over a written list of granted names runs with no prompt."
)


def dispatcher_name_variable_is(command, safe_verbs, safe_exact_commands):
    """True when the refused part of `command` runs a dispatcher whose
    function name is an unresolved variable. Asking the human about it buys
    nothing: the human would be approving a name neither of you can see, and
    writing the names out always works, so the agent is sent back instead.
    A loop over a written list has its names substituted before this is
    asked, so what still starts with `$` here truly cannot be known."""
    try:
        found = untrusted_piece(command, safe_verbs, safe_exact_commands)
    except Exception:
        return False
    if found is None or found[0] is None:
        return False
    words = list(found[0])
    for index in range(len(words) - 2):
        if words[index] == "node" and words[index + 1] in NODE_DISPATCHER_SCRIPTS:
            return words[index + 2].startswith("$")
    return False


def splittable_statements(command, safe_verbs, safe_exact_commands):
    """If `command` is a chain that would be better run as separate Bash calls,
    return (trusted_pieces, the_one_blocked_piece); else None.

    The condition is deliberately narrow, because splitting can make things
    worse. Asking Claude to split a chain with THREE untrusted pieces turns one
    prompt into three - the opposite of the point. So a split is proposed only
    when exactly one piece is not already allowed and at least one is: the
    human's prompt count stays at one and that one prompt becomes a single
    plain command instead of an opaque chain. That matters beyond legibility -
    a lone `node scripts/ai.mjs <fn>` can be granted by name and never asked
    about again, while a chain can never be granted at all.

    Two further conditions, both learned from the regression corpus rather than
    reasoned out in advance, and both about not giving advice this branch is
    not entitled to give:

    The blocked piece must BE a dispatcher call. `ls; rm -rf /` also has one
    untrusted piece, and telling Claude to run that one on its own is advice
    nobody should hand out. Restricting the branch to the one shape it can
    honestly recommend keeps every other command on the answer it had.

    And nothing may carry a variable. `S=/etc; ls > $S/passwd` is not two
    commands that happen to be adjacent - the second reads what the first set,
    so splitting it does not preserve it, and this is exactly where the guard
    means to fail closed."""
    found = chain_trusted_and_one_blocked(command, safe_verbs, safe_exact_commands, 2)
    if found is None or not ai_dispatcher_call_is(found[1]):
        return None
    return found


CHAIN_UNKNOWN_PIECES_MINIMUM = 3


def chain_unknown_pieces(command, safe_verbs, safe_exact_commands):
    """The trusted pieces and the blocked pieces of a long chain, or None.

    Any number of blocked pieces comes back, not just one. Keeping two with the
    human saved one prompt on paper and cost a whole chain to read in practice:
    a chain seen prompting ran the same harmless command twice.

    Reading is what a long chain costs the human: every line has to be checked
    to find the one that matters. Sending it back runs nothing, so it cannot be
    less safe than asking; the piece still reaches the person if the agent still
    wants it, now alone. This does not recommend that piece, which is what
    splittable_statements refuses to do for anything but a dispatcher call, so
    the message here asks whether it is needed at all.

    A two-piece chain stays on the answer it had: it is already short to read."""
    return chain_trusted_and_blocked(
        command, safe_verbs, safe_exact_commands, CHAIN_UNKNOWN_PIECES_MINIMUM
    )


def chain_trusted_and_one_blocked(command, safe_verbs, safe_exact_commands, pieces_minimum):
    """(trusted_pieces, the_one_blocked_piece) when `command` is such a chain
    with exactly one piece not allowed, else None."""
    found = chain_trusted_and_blocked(command, safe_verbs, safe_exact_commands, pieces_minimum)
    if found is None or len(found[1]) != 1:
        return None
    return found[0], found[1][0]


def chain_trusted_and_blocked(command, safe_verbs, safe_exact_commands, pieces_minimum):
    """(trusted_pieces, blocked_pieces) when `command` is a chain of at least
    `pieces_minimum` independent statements with some allowed and some not,
    else None. A variable or an assignment means the pieces may depend on each
    other, so those are not chains in this sense.

    `$?` is not such a variable: nothing in the chain sets it by name, and it is
    how a run usually reports how it ended. If the agent drops the piece just
    before it, it reports the piece before that instead, which is only a wrong
    number on screen."""
    if "$" in command.replace("$?", ""):
        return None
    pieces = split_top_level_statements_text(command)
    if pieces is None or len(pieces) < pieces_minimum:
        return None
    for piece in pieces:
        head = piece.split()[0] if piece.split() else ""
        if "=" in head:
            return None
    trusted = []
    blocked = []
    for piece in pieces:
        try:
            ok = is_safe(piece, safe_verbs, safe_exact_commands)
        except Unsupported:
            ok = False
        if ok:
            trusted.append(piece)
        else:
            blocked.append(piece)
    if not blocked or not trusted:
        return None
    return trusted, blocked


def chain_substitution_refused_piece(command, safe_verbs, safe_exact_commands):
    """The refused part of a long chain or loop holding a `$(...)`, as text, or
    None.

    chain_unknown_pieces cannot read these: it needs a text split, and a
    substitution has separators of its own. So this asks the tokenizer. The
    permissive validator is for counting only and decides nothing; whether the
    part is refused comes from untrusted_piece, which checks every substitution.

    Only the first refused part can be named, so a second one comes back when
    the agent runs what is left. That costs the agent a call and the human
    nothing. A part the hook could not read stays with the human, since nothing
    here could say what to do instead. Like every hand-back this only turns a
    prompt into a refusal, so it cannot let anything run."""
    if "$(" not in command:
        return None
    try:
        tokens = tokenize(command, lambda inner: True, _literal_var_map(command))
        found = untrusted_piece(command, safe_verbs, safe_exact_commands)
    except Exception:
        return None
    if len(split_statements(tokens)) < CHAIN_UNKNOWN_PIECES_MINIMUM:
        return None
    if found is None or found[0] is None or found[1] is not None:
        return None
    return tokens_text(found[0])


def ai_dispatcher_call_is(piece):
    """True iff `piece` is a plain `node scripts/ai.mjs <fn> ...` call, the one
    blocked shape this branch is entitled to recommend running on its own -
    it is read-only until the function says otherwise, it is what a permission
    rule can name, and a wrapper or a pipe around it does not change either."""
    for words in statements_words(piece):
        if len(words) >= 3 and words[0] == "node" and words[1] in AI_DISPATCHER_SCRIPTS:
            return True
    return False


GIT_WRITE_COMMIT_SUBCOMMANDS = {"add", "commit"}

# Subcommands that throw work away rather than record it. In a normal checkout
# that is a personal undo; here it is not. Several Claudes and the human share
# ONE working directory, so `git checkout .claude/settings.json` discards every
# peer's uncommitted edit to that file along with your own, and neither you nor
# the human approving the prompt can see what was in flight. That is what makes
# a prompt the wrong answer and a deny the right one: the question "may I throw
# away whatever other people have not committed yet?" has no informed approver.
GIT_DISCARD_SUBCOMMANDS = {"checkout", "restore", "reset", "stash", "clean"}

# `git stash` alone moves the whole working tree into a stash; `git stash list`
# and `git stash show` only read. The reading pair is already granted, and a
# floor runs before the allow decision, so without this exception the floor
# would silently revoke a rule the human wrote.
GIT_STASH_READ_ONLY = {"list", "show"}


def find_git_commit_write(command):
    """If any statement in `command` is a bare `git add`/`git commit` - the
    commit flow Claude must run through the sanctioned commit function instead
    of raw git - return that git subcommand so main() can DENY it with a
    redirect (turning what would be a human prompt into a self-correction
    Claude can act on). Else None.

    Quote-aware and prefix-unwrapping like the other floor finders, so
    `grep 'git commit' f` is NOT matched and a leading timeout/xargs prefix is
    unwrapped; an unparseable command returns None and falls through to normal
    handling. Only the bare `git <sub>` shape is caught - a `git -C <dir> ...`
    form is deliberately left alone so this floor never overrides an exact
    `git -C ...` allow rule the human may have granted."""
    for words in statements_words(command):
        if len(words) >= 2 and words[0] == "git" and words[1] in GIT_WRITE_COMMIT_SUBCOMMANDS:
            return words[1]
        if len(words) >= 2 and words[0] == "git" and words[1] in GIT_DISCARD_SUBCOMMANDS:
            if words[1] == "stash" and words[2:3] and words[2] in GIT_STASH_READ_ONLY:
                continue
            return words[1]
        directed = git_repo_root_directed_subcommand(words)
        if directed in GIT_DISCARD_SUBCOMMANDS:
            return directed
    return None


def snapshot_detached_checkout_is(command):
    """True iff the whole command is `git -C <dir under /dev/shm> checkout
    --detach <ref>` and nothing else.

    This one shape is auto-approved because it is provably harmless, and it
    recurs: a snapshot worktree in tmpfs is advanced to a commit every time the
    gates are run there. Detaching moves no branch, so nothing another Claude
    could be standing on is touched, and the only state it overwrites belongs
    to that scratch worktree.

    Being in /dev/shm is NOT by itself the reason, and assuming it would be a
    mistake worth naming: a worktree's .git points back at the real
    repository, so a commit or a branch checkout made from tmpfs writes to the
    same objects and refs everyone else is using. Volatile storage says
    nothing about what a git command can reach from inside it. `--detach`
    does, which is why the check insists on it rather than on the path alone.
    Any extra word makes it a different command and it falls through."""
    try:
        tokens = tokenize(command)
    except Unsupported:
        return False
    statements = list(split_statements(tokens))
    if len(statements) != 1:
        return False
    words = _strip_command_prefixes(statements[0])
    if len(words) != 6:
        return False
    shape = [words[0], words[1], words[3], words[4]]
    if shape != ["git", "-C", "checkout", "--detach"]:
        return False
    directory = os.path.normpath(words[2])
    inside = directory.startswith("/dev/shm/")
    return inside


def git_repo_root_directed_subcommand(words):
    """The subcommand of a `git -C <dir> <sub>` aimed at THIS repo's root, or
    None.

    The `-C` form is otherwise left alone, so that a floor can never override an
    exact `git -C ...` rule the human granted. That reasoning holds for the
    commit subcommands and fails for the discarding ones: no such rule exists,
    and `git -C /home/j/a/repos/love checkout .` throws away every peer's
    uncommitted work exactly as the bare spelling does - the `-C` only changes
    where it is typed from. Only this repo's root is named, so a worktree
    somewhere else, which is a throwaway by construction, keeps the answer it
    had."""
    if len(words) < 4 or words[0] != "git" or words[1] != "-C":
        return None
    directory = os.path.normpath(words[2])
    if directory != os.path.normpath(REPO_ROOT):
        return None
    return words[3]


def git_commit_write_deny_reason(subcommand):
    if subcommand in GIT_DISCARD_SUBCOMMANDS:
        return (
            f"`git {subcommand}` is refused: it throws away uncommitted work, "
            "and the working directory is shared. Several Claudes and the "
            "human edit these same files at once, so this discards whatever "
            "THEY have in flight too - and nobody, including the human "
            "approving a prompt, can see what that was. A prompt cannot make "
            "that call, so it is refused here instead.\n"
            "  - undoing your OWN edit: use the Edit tool to put the text "
            "back. It is the only undo that touches just your change.\n"
            "  - wanting a clean tree to re-test something: commit first with "
            "`node scripts/ai.mjs ai_git`, which is cheap and keeps the "
            "history linear. A commit you regret is recoverable; a discard is "
            "not.\n"
            "  - reading what changed: `git diff` and `git status` are "
            "already trusted and change nothing.\n"
            "If a genuine revert is really needed, ask the human - they can "
            "see which peers are running. See CLAUDE.md - 'Editing protocol "
            "(optimistic concurrency)'."
        )
    return (
        f"`git {subcommand}` is refused: Claude commits through the sanctioned "
        "function, never raw git - it does add+commit as one atomic step with "
        "the fixed 'ai' message. Use `node scripts/ai.mjs ai_git` for the love "
        "repo (whole tree, message 'ai'), or `node scripts/ai.mjs "
        "git_ac_call_folder_try <folder> ai \"\"` for another repo like the memory "
        "dir. See CLAUDE.md - 'Editing protocol (optimistic concurrency)'."
    )


AWK_TEXT_TOOLS = {"awk", "gawk", "mawk", "nawk"}


def find_awk_text_tool(command):
    """If any statement/pipe segment in `command` invokes awk (or a gawk/mawk/
    nawk variant), return that program name so main() can DENY it with a rewrite
    hint - turning what would be a human prompt (awk is never auto-trusted) into
    a self-correction Claude can act on. Else None.

    awk is Turing-complete and can exec (`system(...)`) and write files
    (`print > "file"`), so it's the same eval/write seam as `sed -i`/`node -e` -
    never safe to blanket-allow. In this repo's inspection idiom (extract a
    column, count, sum) it's always rewritable with an already-trusted verb
    (wc/cut/grep -o/sort), which the deny reason names; genuine field logic goes
    in a committed JS fn or the sandboxed throwaway, and a true one-off escapes
    to the human.

    Quote-aware and prefix-unwrapping like the other floor finders; an
    unparseable command returns None and falls through. Safe as a floor: awk is
    never in the allow-list, so this only ever converts an 'ask' into a
    self-correcting 'deny', never blocks something that would have auto-approved."""
    for words in statements_words(command):
        if words and words[0] in AWK_TEXT_TOOLS:
            return words[0]
    return None


def awk_text_tool_deny_reason(program):
    return (
        f"`{program}` is refused: it's Turing-complete and can exec "
        "(`system(...)`) and write files (`print > \"file\"`), so - like "
        "`sed -i`/`node -e` - it's never auto-trusted. For the usual inspection "
        "one-liners rewrite with an already-allowed verb: a byte/line count -> "
        "`wc -c`/`wc -l`; a column -> `cut -d<sep> -f<n>` or `grep -oE`; "
        "sort/dedup/first/last -> `sort`/`uniq`/`head`/`tail`. For real field "
        "logic put it in a committed JS fn (see CLAUDE.md - 'Scripting in JS, "
        "not bash') or the sandboxed throwaway. If none of these fit a genuine "
        "one-off, ask the human to approve the awk."
    )


DAEMON_UNIT_PREFIX = "love_"


def pid_daemon_unit(pid):
    """The systemd unit a running process belongs to, read from
    /proc/<pid>/cgroup, or None. `journalctl _PID=N` on one of this repo's
    daemons is the same read as `-u love_<name>`, spelled by process; this
    lets it get the same pointer. A process that is gone, or one outside any
    unit, gives None, and the command is left as it was."""
    try:
        with open(f"/proc/{pid}/cgroup", encoding="utf-8") as f:
            text = f.read()
    except OSError:
        return None
    m = re.search(r"/([A-Za-z0-9_.@-]+)\.service\s*$", text, re.M)
    return m.group(1) if m else None


def find_journalctl_daemon_unit(command):
    """If any statement/pipe segment in `command` reads the journal of one of
    THIS repo's daemons (`journalctl ... -u love_<name>`), return that unit name
    so main() can DENY it with a pointer at the named reader. Else None.

    Deliberately narrow: only units carrying the love_ prefix this repo gives
    its own systemd units are matched, so `journalctl -u sshd`, a boot log, or
    any other unit falls through to normal handling untouched. journalctl itself
    is not the hazard here - it is that the repo already has an argumentless
    function answering this question for every daemon at once, which the guard
    can name at the moment somebody types the raw command instead.

    Quote-aware and prefix-unwrapping like the other floor finders; an
    unparseable command returns None and falls through. Safe as a floor:
    journalctl is never in the allow-list, so this only ever converts an 'ask'
    into a self-correcting 'deny', never blocks something that would have
    auto-approved."""
    for words in statements_words(command):
        if not words or words[0] != "journalctl":
            continue
        for index, word in enumerate(words):
            if index == 0:
                continue
            unit = None
            if word in ("-u", "--unit") and index + 1 < len(words):
                unit = words[index + 1]
            elif word.startswith("--unit="):
                unit = word[len("--unit="):]
            elif word.startswith("-u") and len(word) > 2:
                unit = word[2:]
            elif word.startswith("_PID=") and word[5:].isdigit():
                unit = pid_daemon_unit(word[5:])
            if unit is not None and unit.startswith(DAEMON_UNIT_PREFIX):
                return unit
    return None


def journalctl_daemon_unit_deny_reason(unit):
    return (
        f"`journalctl -u {unit}` is refused: this repo's own daemons already "
        "have a named reader. Run `node scripts/ai.mjs daemons_journal_recent` "
        "instead - it answers for every love_ daemon at once, keyed by the "
        "function name, so a mistyped unit cannot come back empty and read as a "
        "quiet daemon. It takes no arguments, which is what lets it hold a "
        "standing approval where the single-daemon form cannot. For whether a "
        "daemon is up rather than what it has said, use `node scripts/ai.mjs "
        "daemons_status`. Units outside this repo are not refused - only love_ "
        "ones are, because only those have a function that already answers."
    )


GREP_PLAIN_PATTERN_CHARACTERS = set(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-"
)

# The only short flags kept: r/R ask for the recursive walk this floor is about,
# and n/l/h/c only change how the same matches are printed - a line number, the
# file names alone, no file name, a count - every one of which is already in the
# records the named search hands back. Anything else (-i, -w, -v, -E, -P, -F,
# -A/-B/-C, --include ...) changes WHICH lines match, and the named search has no
# answer for it, so its presence takes the whole command out of this floor.
GREP_PLAIN_FLAG_LETTERS = set("rRnlhc")
GREP_RECURSIVE_FLAG_LETTERS = set("rR")


def grep_word_inside_repo_is(path):
    """True when `path` names something this repo holds, so the named search can
    answer for it. An absolute path must sit at or under REPO_ROOT; a relative
    one must not climb out with `..`, and is read as repo-relative because that
    is where these commands are run from. A `~` or a variable is not resolvable
    here and so is never claimed."""
    if path.startswith("~") or "$" in path:
        return False
    if os.path.isabs(path):
        normalized = os.path.normpath(path)
        return normalized == REPO_ROOT or normalized.startswith(REPO_ROOT + os.sep)
    if path.startswith("-"):
        return False
    parts = os.path.normpath(path).split(os.sep)
    return ".." not in parts


# The two ways the memory notes can be written down, generated from
# js/memory_folder_spellings.mjs, because one of them goes through a link in the
# assistant's own settings folder and the other has the link already followed.
# A decider knowing only one would let the other straight past while looking as
# though it had checked.
from memory_folder_spellings import MEMORY_FOLDER_SPELLINGS


def grep_word_inside_memory_is(path):
    """True when `path` names the memory notes, either spelling, so the named
    notes search can answer for it.

    Absolute only. A relative path here is read as repo-relative everywhere else
    in this file, and guessing that a bare word meant the notes because somebody
    might have changed directory first would deny a repo search by mistake."""
    if not os.path.isabs(path):
        return False
    normalized = os.path.normpath(path)
    for folder in MEMORY_FOLDER_SPELLINGS:
        root = os.path.normpath(folder)
        if normalized == root or normalized.startswith(root + os.sep):
            return True
    return False


def find_plain_recursive_grep(command, inside_is):
    """If any statement/pipe segment in `command` walks a folder `inside_is`
    claims, for a plain word, with grep, return that word so main() can DENY it
    with a pointer at whichever named search answers for that folder. Else None.

    This is the shape the sessions ran by hand more than any other: a recursive
    grep for one ordinary word, ending in a pipe because the answer came back as
    printed lines rather than as records. The named searches give the same
    matches back as records - the file, the place, the line - and each holds a
    standing approval, which the raw command cannot, because each takes a word
    and can only ever look in the one folder filled in for it.

    Which folder is the only thing that differs between the repo floor and the
    notes floor, so it is the only thing received - everything about reading a
    grep line is the same either way and is written here once.

    Deliberately narrow, and every narrowing is a case the named search cannot
    answer. The program must be exactly grep; the walk must be recursive; every
    flag must be one that changes only how matches are printed; the pattern must
    be a single plain word with no regular-expression character in it, since the
    named search matches the text as written; and every path given must be one
    the predicate claims. A command failing any of those falls through untouched.

    Unlike the other floors here, grep IS auto-approved, so this one converts an
    'allow' into a 'deny' rather than an 'ask' into one. That is why the slice is
    drawn where it is: inside it the named search returns the same matches, so
    the cost of being wrong is one redirect Claude can answer in the loop, and
    the guard corpus pins both directions."""
    for words in statements_words(command):
        if not words or words[0] != "grep":
            continue
        recursive = False
        flags_plain = True
        positional = []
        for word in words[1:]:
            if word == "--recursive":
                recursive = True
                continue
            if word.startswith("--"):
                flags_plain = False
                break
            if word.startswith("-") and len(word) > 1:
                letters = set(word[1:])
                if not letters <= GREP_PLAIN_FLAG_LETTERS:
                    flags_plain = False
                    break
                if letters & GREP_RECURSIVE_FLAG_LETTERS:
                    recursive = True
                continue
            positional.append(word)
        if not flags_plain or not recursive:
            continue
        if len(positional) < 2:
            continue
        pattern = positional[0]
        if not pattern:
            continue
        if not set(pattern) <= GREP_PLAIN_PATTERN_CHARACTERS:
            continue
        paths = positional[1:]
        if all(inside_is(path) for path in paths):
            return pattern
    return None


def find_repo_plain_recursive_grep(command):
    """The same shape asked about this repo's own files."""
    return find_plain_recursive_grep(command, grep_word_inside_repo_is)


def find_memory_plain_recursive_grep(command):
    """The same shape asked about the memory notes, which are their own folder
    outside this repo and have their own named search."""
    return find_plain_recursive_grep(command, grep_word_inside_memory_is)


def memory_plain_recursive_grep_deny_reason(word):
    return (
        f"Walking the memory notes for `{word}` with grep is refused: the notes "
        f"have a named search too. Run `node scripts/ai.mjs memory_lines_search "
        f"{word}` instead - it hands every matching line back as records, each "
        "carrying the note it came from and the place it sits at, and it takes a "
        "word and nothing else, which is what lets it hold a standing approval. "
        "Searching the notes before re-deriving something is the habit worth "
        "keeping; typing the folder out by hand is not. For this repo's own "
        "files the same shape is `node scripts/ai.mjs repo_lines_search <word>`. "
        "Only this one shape is refused - a real pattern, a case-insensitive or "
        "inverted or word-bounded match, or a read of a single note is untouched, "
        "because the named search has no answer for those."
    )


def repo_plain_recursive_grep_deny_reason(word):
    return (
        f"Walking this repo for `{word}` with grep is refused: the repo already "
        f"has a named search for it. Run `node scripts/ai.mjs repo_lines_search "
        f"{word}` instead - it hands every matching line back as records, each "
        "carrying the file it came from and the place it sits at, so the answer "
        "needs no pipe to be read. It takes a word and nothing else, which is "
        "what lets it hold a standing approval where a search that receives a "
        "folder never could. For the memory notes rather than the code, the "
        "same shape is `node scripts/ai.mjs memory_lines_search <word>`; for "
        "which functions mention a name, `node scripts/ai.mjs "
        "data_identifiers_search <name>`. Only this one shape is refused - a "
        "grep with a real pattern, a case-insensitive or inverted or "
        "word-bounded match, a folder outside this repo, or a read of a single "
        "file is untouched, because the named search has no answer for those."
    )


JS_SOURCE_PATH_PATTERN = re.compile(r"^js/([A-Za-z][A-Za-z0-9_]*)\.mjs$")
ECHO_SEPARATOR_CHARACTERS = set(
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-=.: "
)


def echo_separator_is(words):
    """Whether a statement is an `echo` of plain words and nothing else - the
    hand-rolled label people put between two cats so the sources that follow
    can be told apart.

    It counts as part of the cat shape rather than as another program, because
    it is there to answer the same question the named command answers by
    recording each source under its own name. Anything an echo could do beyond
    saying a word - a flag, a path, a redirection, anything the shell would
    expand - falls outside, and takes the whole line out of the slice."""
    if not words or words[0] != "echo":
        return False
    for word in words[1:]:
        if not word or word.startswith("-"):
            return False
        if not set(word) <= ECHO_SEPARATOR_CHARACTERS:
            return False
    return True


def cat_js_source_function_names(command):
    """The function names of a command line that is nothing but `cat` handed
    this repo's own sources, or None when the line is anything else.

    Measured over fourteen days: `cat` received 8238 words, and 6324 of them
    were a js/*.mjs path. That is one shape, not a program - reading the source
    of a function by typing out where its file sits - and the repo has answered
    it by name since function_read_multiple was written.

    Narrow on purpose. Every statement on the line has to be a bare `cat` or an
    echo_separator_is label, and every word a cat receives has to name a source
    file in js/. A pipe into head
    or grep, a flag, a redirection, a file anywhere else, or any other program
    along the line takes the whole line out of the slice, because the named
    command answers with whole sources recorded under their names and cannot
    stand in for a trimmed or filtered read."""
    names = []
    for words in statements_words(command):
        if echo_separator_is(words):
            continue
        if not words or words[0] != "cat":
            return None
        if len(words) < 2:
            return None
        for word in words[1:]:
            inside = word
            if os.path.isabs(inside):
                normalized = os.path.normpath(inside)
                if not normalized.startswith(REPO_ROOT + os.sep):
                    return None
                inside = normalized[len(REPO_ROOT) + 1 :]
            match = JS_SOURCE_PATH_PATTERN.match(inside)
            if match is None:
                return None
            names.append(match.group(1))
    if not names:
        return None
    return names


def cat_js_source_deny_reason(names):
    asked = ",".join(names)
    return (
        "Reading this repo's own sources by typing out where their files sit "
        f"is refused: run `node scripts/ai.mjs function_read_multiple {asked}` "
        "instead. It asks by the function's own name rather than by a path, so "
        "an alias reaches it and a moved file still answers; it hands back one "
        "source per name, recorded under the name it belongs to, which is the "
        "one thing a run of sources read straight through otherwise loses; and "
        "it reports a name nothing answers to as nothing rather than throwing "
        "away every source already read. Only this one shape is refused - a "
        "read of anything outside js/, a flag, a redirection, or a cat piped "
        "into something that trims or searches it is untouched, because the "
        "named command has no answer for those."
    )


def dispatcher_deny_reason(fn):
    return (
        f"Running {fn} from the command line is refused: {fn} runs arbitrary "
        "code/commands from its arguments - it's `node -e` wearing a function "
        "name, so it's denied even if allow-listed. Internal use (a committed "
        "function that calls it with fixed arguments) is fine; what's blocked "
        "is invoking it directly as a command-line escape hatch. If you need a "
        "shell/eval step, put it inside reviewed, committed repo code. See "
        "CLAUDE.md - 'Throwaway node - never raw `node -e`'."
    )


# A path under this session-scoped folder is a background task's own output
# file - the harness writes it, names it in the tool result, and re-invokes the
# caller when the command exits. SCRATCHPAD_PREFIX already spells the folder
# every session of this repo gets; the session id and the task id are the two
# words that vary.
TASK_OUTPUT_RE = re.compile(
    re.escape(SCRATCHPAD_PREFIX) + r"[^/\s'\"]+/tasks/[^\s'\";|)]+"
)

# The loop keyword, and a wait inside it. `read -t` is a sleep wearing another
# name and is what these are actually written with, since a foreground `sleep`
# is refused by the harness; `sleep` is listed too so the plainer spelling is
# caught the same way.
POLL_LOOP_RE = re.compile(r"(^|[\s;&|(])(for|while|until)\s")
POLL_WAIT_RE = re.compile(r"(^|[\s;&|(])(read\s+-t\b|sleep\s)")


def task_output_poll_loop_path(command):
    """If `command` is a loop that busy-waits on a background task's output
    file, return that path; else None.

    There is nothing to wait for. A background Bash command re-invokes its
    caller when it exits, so the loop's whole job is done by the harness -
    what it buys is a prompt on the way in (nothing grants a loop carrying
    `read` and a command substitution) and then a turn spent sitting still.
    Measured over the seven days to 2026-08-02: nine such prompts from one
    session, the worst wait in that bucket seven hours.

    Narrow on purpose. Polling is the right shape for state this harness
    cannot see - a deploy, a CI run, a page going live - and one of those is
    in the same measurement, waiting on a URL. So the tell is not the loop; it
    is the loop naming a path under the session's own tasks folder, which is
    the one place the notification is guaranteed. Everything else keeps the
    answer it had.

    Safe as a floor: a loop like this is never allow-listed, so this only
    converts a silent fall-through into a deny that names the way forward -
    and the way forward is always open, since reading the file is already
    approved and needs no loop around it."""
    if not POLL_LOOP_RE.search(command) or not POLL_WAIT_RE.search(command):
        return None
    match = TASK_OUTPUT_RE.search(command)
    if match is None:
        return None
    return match.group(0)


def task_output_poll_loop_deny_reason(path):
    return (
        "There is nothing to wait for here - that file belongs to a "
        "background command, and you are re-invoked automatically when it "
        "exits, so the loop only spends a turn sitting still and asks the "
        "human for permission on the way in.\n"
        "  - to see what has been written so far: "
        f"`tail -30 {path}` (already approved, no loop needed)\n"
        "  - to see the rest: end the turn. The notification arrives on its "
        "own and names this same file.\n"
        "Polling is still right for something this harness cannot see - a "
        "deploy going live, a run on another machine - and a loop over one of "
        "those is left alone. This is only about a task it already watches "
        "for you."
    )


# A dispatcher call whose own output is sent to a file. The middle of the
# pattern deliberately excludes the operators that end a statement, so the
# redirect has to belong to the SAME statement as the ai.mjs call - otherwise
# `node scripts/ai.mjs x | tail -5; grep foo > f` would read as one.
AI_REDIRECT_RE = re.compile(
    r"scripts/ai\.mjs\s+[a-z0-9_]+[^|;&\n<>]*?>>?\s*([^\s|;&<>]+)"
)

# `2>&1` is a fd-dup, not a file, and it is written on most of these lines. It
# is taken off first so the `&` in it cannot be mistaken for backgrounding and
# the `>` in it cannot be mistaken for the redirect being looked for.
STDERR_DUP_RE = re.compile(r"\d?>&\d")


def ai_output_redirect_target(command):
    """If `command` sends a `node scripts/ai.mjs <fn>` call's own output to a
    file, return that file; else None.

    The redirect is redundant. A short answer prints whole, and a long one
    prints both ends and is filed under gitignore/ai_result_<pid>.json with the
    path on the last line - so the file the caller is making by hand already
    exists, written by the command itself. What the redirect adds is a write to
    a path nothing has approved, which is a human prompt for something the run
    never needed.

    Sits AFTER the allow decision in main() on purpose. That placement is what
    makes it safe rather than an argument that it is: a redirect into the
    session scratchpad or into scripts/temp is already auto-approved and has
    returned before this is reached, so this can only ever turn a prompt into a
    self-correction, never an approval into a refusal. Measured over the seven
    days to 2026-08-20: of 182 proved waits on a redirected dispatcher call,
    168 went to the scratchpad and were the ungranted FUNCTION asking, not the
    redirect - the shape is worth about nine waits a week, and reading it as
    182 is the mistake this comment exists to stop somebody repeating.

    Narrow in the two ways the other text-matched floors are narrow. A `$`
    anywhere means one part of the line is reading what another part set, which
    is where a guess must fail closed; a `&` that is not a fd-dup means the
    command backgrounds, which is a second thing to advise about and not this
    one. /dev/null is not a file anybody reads back, so discarding output keeps
    the answer it had."""
    text = STDERR_DUP_RE.sub("", command)
    if "$" in text or "`" in text or "&" in text:
        return None
    match = AI_REDIRECT_RE.search(text)
    if match is None:
        return None
    target = match.group(1)
    if target.endswith("/dev/null") or target == "/dev/null":
        return None
    return target


def ai_output_redirect_deny_reason(target):
    return (
        f"Drop the `> {target}` and run the command on its own - the file you "
        "are making by hand is one the command already writes.\n"
        "  - a short answer prints whole, so there is nothing to catch\n"
        "  - a long one prints both ends and files the whole thing under "
        "`gitignore/ai_result_<pid>.json`, naming that path on its last line - "
        "read that file\n"
        "What the redirect adds is a write to a path nothing has approved, "
        "which is why it reaches the human at all. If you genuinely need a "
        "file of your own, the session scratchpad is already approved to "
        "redirect into and needs no permission."
    )


# The dispatcher functions that delete their own input file once they have read
# it, generated from js/functions_input_taken_away.mjs so a rename on that side
# cannot leave a stale name being advised about here.
from functions_input_taken_away import FUNCTIONS_INPUT_TAKEN_AWAY

# Granted functions that only call another function with fixed plain-word
# inputs, each as "twin fn arg ...", generated from
# js/functions_fixed_call_twins.mjs. See fixed_call_twin.
from functions_fixed_call_twins import FUNCTIONS_FIXED_CALL_TWINS


def fixed_call_twin(command):
    """If `command` is a lone dispatcher call that a granted function makes
    with exactly these inputs, return (fn, args, twin); else None.

    The reason it exists: a function that takes a word cannot be granted when
    what it reaches could be steered by that word, so its prompt comes back
    every time and the grant it suggests is refused. A granted function taking
    nothing and passing that same word is the identical call, and only the
    JS side can read that one stands for the other - so it does, and this
    reads the generated answer. Matched on the whole input list, never on the
    name alone: a different word is a different call the twin does not make."""
    statements = list(statements_words(command))
    if len(statements) != 1:
        return None
    words = statements[0]
    if len(words) < 4 or words[0] != "node" or not ai_script_is(words[1]):
        return None
    call = words[2:]
    for line in FUNCTIONS_FIXED_CALL_TWINS:
        twin, *made = line.split(" ")
        if made == call:
            return (words[2], words[3:], twin)
    return None


def fixed_call_twin_deny_reason(fn, args, twin):
    return (
        f"Run this instead - it is already approved, so it needs no human:\n"
        f"  node scripts/ai.mjs {twin}\n"
        f"`{twin}` takes nothing and only calls `{fn} {' '.join(args)}`, so "
        "it is the same call. "
        f"`{fn}` itself cannot be granted, because a rule for it would cover "
        "every input it is ever handed."
    )


def cp_into_scripts_temp(command):
    """True when some statement copies a file into scripts/temp.

    The reason it exists: the read-only sandbox reads only the repo, so a file
    made elsewhere - a session scratchpad - gets copied in before a sandboxed
    script reads it, and `cp` has no rule, so the copy asks the human every
    time. Written into scripts/temp in the first place it needs no copy and
    nobody is asked."""
    for words in statements_words(command):
        if len(words) < 3 or words[0] != "cp":
            continue
        target = words[-1]
        for prefix in ("scripts/temp", "./scripts/temp",
                       "/home/j/a/repos/love/scripts/temp"):
            if target == prefix or target.startswith(prefix + "/"):
                return True
    return False


def cp_into_scripts_temp_deny_reason():
    return (
        "Write the file into scripts/temp in the first place instead of "
        "copying it there - `cp` has no rule, so the copy asks the human "
        "every time. Writing there is already approved: the Write tool on "
        "scripts/temp/<name>, or a command's output sent there with "
        "`> scripts/temp/<name>`. The read-only sandbox reads only the repo, "
        "so scripts/temp is where anything it reads should be made."
    )

# One dispatcher statement followed by a removal, and nothing else on the line.
# The middle excludes the operators that end a statement, so the `rm` has to be
# chained onto THIS call rather than onto something further along.
AI_RM_CHAIN_RE = re.compile(
    r"^(\s*(?:[A-Za-z_][A-Za-z0-9_]*=[^\s|;&<>]+\s+)*"
    r"node\s+scripts/ai\.mjs\s+([a-z0-9_]+)((?:\s+[^\s|;&<>]+)*))"
    r"\s*(?:&&|;)\s*rm\s+(?:-[A-Za-z]+\s+)*([^\s|;&<>]+)\s*$"
)


def ai_input_taken_away_chain(command):
    """If `command` is one of the calls that removes its own input, with a
    removal of that same input chained onto it, return the bare call, the
    function, and the file; else None.

    The removal is redundant. These commands store every passage out of the
    file they were handed and then delete it themselves, saying so in what they
    return (`taken_away`), so the `rm` runs against a path that is already gone.
    What it adds is a chain, and a chain can never inherit the standing grant
    the bare call has - so a run that would have gone through untouched stops
    and asks the human instead. Measured over the seven days to 2026-08-29: 704
    such runs, every one of them a click nobody needed to make.

    Sits AFTER the allow decision in main(), like the redirect floor above it,
    which is what makes it safe rather than an argument that it is: anything
    already approved has returned by here, so this can only turn a prompt into
    a correction Claude can act on.

    The claim that the file is already gone has to be TRUE, so it is checked
    rather than assumed: one of the words handed to the command must appear in
    the path being removed. That is what makes the removed file the input this
    call was given, and not some other file the caller had a real reason to
    delete. A `$` or a backtick means one part of the line is reading what
    another part set, which is where a guess must fail closed."""
    if "$" in command or "`" in command:
        return None
    match = AI_RM_CHAIN_RE.search(command.strip())
    if match is None:
        return None
    bare, fn, rest, target = match.groups()
    if fn not in FUNCTIONS_INPUT_TAKEN_AWAY:
        return None
    words = [word for word in rest.split() if not word.startswith("-")]
    if not any(word in target for word in words):
        return None
    return bare.strip(), fn, target


def ai_input_taken_away_deny_reason(bare, fn, target):
    return (
        f"Drop the `&& rm {target}` and run this on its own - it is already "
        "approved, so it needs no human at all:\n"
        f"  {bare}\n"
        f"`{fn}` takes its own input away once every passage is stored, and "
        "says so in what it hands back (`taken_away`). The removal you are "
        "chaining on runs against a file that is no longer there.\n"
        "The cost is not the failed `rm`, it is this prompt. The bare call is "
        "granted by name and runs untouched; a chain can never inherit that "
        "grant, whatever is in it - which is what turns a run that needed "
        "nobody into a question for the human."
    )


def decide(decision, reason):
    """Emit one verdict and hand back None, so a caller writes
    `return decide("deny", why)` where it used to spell the whole envelope
    out.

    The envelope was written eighteen times in main(), and every one of them
    was the same six lines around a decision word and a sentence - which is
    also why a new branch cost eight lines to add rather than one. Nothing
    here changes what is emitted; the shape is still exactly what the hook
    protocol expects, worked out in one place instead of eighteen."""
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": decision,
            "permissionDecisionReason": reason,
        }
    }))
    return None


# Where this machine keeps something that unlocks an account: the ssh keys
# (no passphrase, and each pushes to a git host), gpg, the shell and python
# histories (typed tokens land there), and the token files of the tools this
# repo uses - gh, firebase (configstore), archive.org (ia.ini), Cloudflare
# (.wrangler) - plus the generic stores. Matched as text anywhere in the
# command, so a mention in any position asks; a false match costs one click,
# a missed one costs a key. Measured 2026-11-08: across every transcript of
# this repo only one command outside the session that wrote this named any of
# them, so asking here interrupts nothing routine.
#
# This is against mistakes, not against a determined author: a glob
# (`~/.s?h`), a quote split (`.ss''h`) or a variable gets past a text match,
# which is why it asks rather than claiming to be a wall.
SECRET_PATH_RE = re.compile(
    r"(?<![A-Za-z0-9_])\.(?:ssh|gnupg|netrc|git-credentials|wrangler)(?![A-Za-z0-9_-])"
    r"|(?<![A-Za-z0-9_])\.(?:bash|zsh|python)_history\b"
    r"|\.config/(?:gh|gcloud|configstore|firebase)(?![A-Za-z0-9_-])"
    r"|\.config/ia\.ini\b"
    r"|\.local/share/keyrings\b"
    # A process's whole environment, and a variable whose name says it holds
    # a secret. `cat /proc/self/environ` and `echo $GITHUB_TOKEN` measured
    # approved unasked on 2026-11-09, printing the same secrets the paths
    # above guard. Upper case only: that is how an environment secret is
    # spelled, and a lower-case `$key` is a loop variable far more often.
    r"|/proc/[A-Za-z0-9_*]+/environ\b"
    r"|\$\{?[A-Z0-9_]*(?:TOKEN|SECRET|PASSWORD|PASSWD|API_KEY|PRIVATE_KEY|CREDENTIALS?)[A-Z0-9_]*\}?"
)


def secret_path_ask_reason(found):
    return (
        f"This command names `{found}`, where this machine keeps something "
        "that unlocks an account (a key, a token, or a history that may hold "
        "one). Anything it prints lands in a transcript that leaves the "
        "machine, so it is asked about every time rather than approved by "
        "the verb's grant. If the work does not need the secret itself, "
        "reach it another way (a repo function that uses the token without "
        "printing it); otherwise approve it once."
    )


try:
    # Only chooses a message, never a verdict, so a missing mirror is
    # allowed to fall back to the general wording rather than raise.
    from functions_outside_irreversible_seams import FUNCTIONS_OUTSIDE_IRREVERSIBLE_SEAMS
except ImportError:
    FUNCTIONS_OUTSIDE_IRREVERSIBLE_SEAMS = {"function_new_from_temp_machine"}

PERSON_ONLY_CALL_RE = re.compile(r"^node scripts/ai\.mjs (\S+)")


def person_only_function_named(command):
    found = PERSON_ONLY_CALL_RE.match(command)
    if found is None:
        return None
    name = found.group(1)
    if name in FUNCTIONS_OUTSIDE_IRREVERSIBLE_SEAMS:
        return name
    return None


# A backgrounding `&`: not half of `&&`, not part of a redirection (`2>&1`,
# `>&2`, `&>f`), and not `|&`.
DETACH_AMPERSAND_RE = re.compile(r"(?<![<>&|])&(?![&>])")
DETACHED_JOB_START_RE = re.compile(r"(?:setsid|nohup)\s")
STATEMENT_BREAK_RE = re.compile(r"[;\n]|&&|\|\|")


def detached_jobs_as_sequence(command):
    """The command with each backgrounding `&` written as `;`, when every job
    it backgrounds starts with `setsid` or `nohup`; otherwise None.

    CLAUDE.md's own advice for a job longer than the Bash tool's limit is
    `setsid nohup CMD > LOG 2>&1 &`, and the tokenizer reads no `&`, so that
    shape asked every time, even with a granted CMD (11 runs in a week).

    Writing `&` as `;` is a reading of the same commands, never a widening:
    the result still has to pass is_safe whole, so every verb in it is judged
    exactly as it would be run in the foreground, and a job differs from its
    foreground run only in when it finishes, not in what it does. An `&`
    inside quotes becomes a `;` inside quotes, still literal text; anything
    the replacement makes unparseable raises Unsupported and keeps asking.

    Only `setsid`/`nohup` jobs: a plain `CMD &` keeps its deny pointing at
    run_in_background, which is tracked and reported, where a detached job
    is the one that must outlive the tool call."""
    pieces = DETACH_AMPERSAND_RE.split(command)
    if len(pieces) < 2:
        return None
    for piece in pieces[:-1]:
        job = STATEMENT_BREAK_RE.split(piece)[-1].strip()
        if not DETACHED_JOB_START_RE.match(job):
            return None
    return ";".join(pieces)


# A `>`/`>>` and the file it writes. A fd-dup (`2>&1`) never matches: its
# target would start with `&`, which the target's characters exclude.
DETACHED_LOG_REDIRECT_RE = re.compile(
    r"(?<![0-9&<>])(\d?>>?)\s*(\"[^\"]*\"|'[^']*'|[^\s;&|<>]+)"
)
DETACHED_LOG_STAND_IN = SCRATCHPAD_PREFIX + "session/scratchpad/job.log"


def detached_log_outside_scratchpad(detached, safe_verbs, safe_exact_commands):
    """The log files a detached job writes outside the scratchpad, when moving
    each of them into the scratchpad is the ONLY change that would let the
    whole command run unasked; otherwise None.

    `setsid nohup CMD > gitignore/x.log 2>&1 &` asked the human 11 times in a
    week with CMD granted. A detached job does need its log - unlike a
    foreground dispatcher call, nothing else catches its output - so the
    advice is not to drop the redirect but to point it at the scratchpad,
    where a log is already approved.

    Called only after the allow decision, so it can turn a prompt into a
    self-correction and never an approval into a refusal. The swapped command
    is checked whole by is_safe, so a job that would still ask for any other
    reason (an ungranted CMD) is left to ask and is never told a reword would
    help."""
    targets = []

    def swap(match):
        target = match.group(2)
        if target[:1] in "\"'":
            target = target[1:-1]
        if target == "/dev/null" or is_safe_scratchpad_target(target):
            return match.group(0)
        targets.append(target)
        return f"{match.group(1)} {DETACHED_LOG_STAND_IN}"

    swapped = DETACHED_LOG_REDIRECT_RE.sub(swap, detached)
    if not targets:
        return None
    try:
        if not is_safe(swapped, safe_verbs, safe_exact_commands):
            return None
    except Unsupported:
        return None
    return targets


def detached_log_deny_reason(targets):
    named = ", ".join(f"`{t}`" for t in targets)
    return (
        f"Write the log into your session scratchpad instead of {named}, as a "
        "whole path (/tmp/claude-…/scratchpad/<name>.log), and run it again - "
        "that is the only part of this detached job that needs a person.\n"
        "A log in the scratchpad is already approved; anywhere else it is a "
        "write to a path nothing has approved, which is why it reaches the "
        "human. The job itself is unchanged: same command, same detach."
    )


def main():
    try:
        payload = json.load(sys.stdin)
    except json.JSONDecodeError:
        return
    if payload.get("tool_name") != "Bash":
        return
    raw_command = (payload.get("tool_input") or {}).get("command", "")
    if not raw_command or not raw_command.strip():
        return
    command = raw_command.strip()

    # Hard floor, evaluated BEFORE any allow decision so that no allow-list
    # rule (mistaken or deliberate) can re-enable it: un-sandboxed
    # arbitrary-code execution. Two shapes, both `node -e` by another name - a
    # raw `node -e`/`--eval`/`-p`/`--print`, and a direct `node <dispatcher>
    # <fn>` to a function that runs arbitrary code/commands from its args. Deny
    # with a redirect message rather than prompting (a flood of un-vettable
    # prompts) or, worse, auto-approving.
    denied_fn = find_denied_dispatcher_function(command)
    if denied_fn or find_raw_node_eval(command):
        return decide("deny", (
            dispatcher_deny_reason(denied_fn) if denied_fn else NODE_EVAL_DENY_REASON
        ))

    # Same hard-floor category as the node-eval block above: `python -c` is
    # arbitrary command-line code, the analog of `node -e`. Floored (not just
    # left to prompt) so it can't be a bypass and so the reflex is handed back
    # to Claude as a redirect. Safe as a floor: python -c is never allow-listed,
    # so this only ever converts a 'silent'/'ask' into a self-correcting 'deny'.
    if find_python_eval(command):
        return decide("deny", PYTHON_EVAL_DENY_REASON)

    # A floor that asks rather than denies: a command naming where this
    # machine keeps a secret. Before any allow decision, because `cat` is
    # granted and reads anywhere - measured 2026-11-08, `cat ~/.ssh/id_ed25519`
    # was approved unasked, and whatever prints lands in a transcript that
    # leaves the machine. See SECRET_PATH_RE.
    secret = SECRET_PATH_RE.search(command)
    if secret:
        return decide("ask", secret_path_ask_reason(secret.group(0)))

    # Same floor-instead-of-prompt reasoning, applied to the shell writing a
    # file from a heredoc: the Write and Edit tools do it without a prompt and
    # fail loudly on a conflict, which a blind append cannot. See
    # find_heredoc_file_write.
    if find_heredoc_file_write(command):
        return decide("deny", HEREDOC_FILE_WRITE_DENY_REASON)

    # And the third spelling of the same thing: the shell rewriting a file in
    # place. Floored for the same reason - sed -i is never allow-listed, so
    # this only ever turns a prompt into a redirect Claude can act on itself,
    # and the tool it redirects to is already approval-free here. See
    # find_in_place_edit.
    if find_in_place_edit(command):
        return decide("deny", IN_PLACE_EDIT_DENY_REASON)

    # The mildest member of the same family: not "there is a safer tool" but
    # "there is an already-trusted spelling of this exact thing". `cmp` is as
    # read-only as `diff` and does no more, so the choice was between widening
    # the trusted verb set for no new capability and redirecting to the verb
    # already in it. See find_cmp_command.
    if find_cmp_command(command):
        return decide("deny", CMP_DENY_REASON)

    # A floor of a different kind: not "there is a better tool" but "this
    # cannot work". A pgrep-conditioned sleep loop self-matches through the
    # bash -c line it is written in, so it never terminates and takes a whole
    # session down with it. Denied rather than left to prompt because a prompt
    # is what approved all twelve of the stuck ones. See find_pgrep_wait_loop.
    if find_pgrep_wait_loop(command):
        return decide("deny", PGREP_WAIT_LOOP_DENY_REASON)

    # And the loop with no exit condition at all, which is the same certainty
    # arrived at more simply. See find_constant_loop.
    if find_constant_loop(command):
        return decide("deny", CONSTANT_LOOP_DENY_REASON)

    # A path-taking command handed exactly the fixed scratch file its granted
    # twin reads. See find_fixed_path_twin.
    twin = find_fixed_path_twin(command)
    if twin:
        return decide("deny", fixed_path_twin_deny_reason(twin))

    # A sleep loop polling a `_line` command that has a `_watch` twin: the
    # twin is that loop, approved once. See find_line_poll_watch.
    watch = find_line_poll_watch(command)
    if watch:
        return decide("deny", line_poll_watch_deny_reason(watch))

    # Also a hard floor (before any allow decision, so a stray allow rule can't
    # re-enable it): Claude runs the repo only through scripts/ai.mjs. Every
    # other scripts/ file - the human's r.mjs/rl.mjs/g.mjs seams and utilities -
    # is denied, so nothing routes around ai.mjs's full-name refusal and JSON
    # output. The human's own terminal never passes through this hook, so this
    # constrains only Claude. The sandboxed throwaway (scripts/temp via unshare)
    # is unaffected - its script is not in word position 1.
    non_ai_script = find_non_ai_scripts_invocation(command)
    if non_ai_script:
        return decide("deny", non_ai_scripts_deny_reason(non_ai_script))

    # Correctness floor rather than a safety one: a dispatcher call naming a
    # function no repo defines is guaranteed to throw, so a prompt spends the
    # human's attention on a command that fails either way. Deny with the
    # near-miss live names so the correction happens in the agent loop. Sits
    # before the allow decision on purpose - a dangling grant (left behind by a
    # deleted function) must not outrank "this name does not exist". Placed
    # after the seam floor so `node scripts/r.mjs <fn>` keeps its own message.
    dead_fn = find_dead_dispatcher_function(command)
    if dead_fn:
        return decide("deny", dead_dispatcher_deny_reason(
            dead_fn, repos_function_names()
        ))

    # The same correctness floor one step on: the name is live, but the call
    # gives it none of the arguments it declares, so it throws for a reason
    # that has nothing to do with the question being asked. Sits beside the
    # dead-name deny because it is the same kind of certainty - no optional
    # parameters anywhere in the repo - and a grant must not outrank it either,
    # since a granted function called wrongly still only produces a wrong
    # answer, just without the click.
    argumentless = find_argumentless_dispatcher_call(command)
    if argumentless:
        return decide("deny", argumentless_dispatcher_deny_reason(
            argumentless[0], argumentless[1]
        ))

    # Near-miss on the sandboxed throwaway: the exact sandbox shape but with an
    # --allow-fs-read path outside the repo. Rather than fall through to a human
    # prompt (silent), hand the correction back to Claude - narrow the path to
    # REPO_ROOT - so the common over-broad-path mistake self-corrects in the
    # agent loop; only a genuine cross-repo read has to escalate to the human.
    # Safe to sit before the allow decision: the detector excludes in-repo paths,
    # so it never shadows the sanctioned (allowed) form.
    near_miss_path = find_sandbox_path_near_miss(command)
    if near_miss_path is not None:
        return decide("deny", sandbox_path_near_miss_deny_reason())

    # Raw `git add`/`git commit`: Claude commits only through the sanctioned
    # function (ai_git / git_ac_call_folder_try), so deny with that redirect
    # rather than prompting the human (an 'ask') - the reason goes back to
    # Claude, which reruns the correct form on its own. Bare `git <sub>` only;
    # a `git -C ...` form is left to normal handling so an exact `git -C` allow
    # rule still wins. Safe as a floor: bare git add/commit is never in the
    # allow-list, so this only ever converts an 'ask' into a self-correcting
    # 'deny', never blocks something that would have auto-approved.
    git_write = find_git_commit_write(command)
    if git_write is not None:
        return decide("deny", git_commit_write_deny_reason(git_write))

    # awk (or a gawk/mawk/nawk variant) in any segment: Turing-complete, can
    # exec (`system(...)`) and write files, so never auto-trusted - but in this
    # repo's inspection idiom always rewritable with a trusted verb. Deny with
    # that rewrite hint rather than prompting the human (an 'ask'), so Claude
    # self-corrects in the loop; a genuine one-off still escapes to the human.
    # Safe as a floor: awk is never allow-listed, so this only ever converts an
    # 'ask' into a self-correcting 'deny', never blocks an auto-approve.
    awk_tool = find_awk_text_tool(command)
    if awk_tool is not None:
        return decide("deny", awk_text_tool_deny_reason(awk_tool))

    # A journal read of one of this repo's own daemons has an argumentless
    # function answering it for every daemon at once. Deny with that pointer
    # rather than prompting the human, so the next Claude reaches the named
    # reader instead of retyping the unit name and getting it wrong. Safe as a
    # floor: journalctl is never allow-listed, so this only ever converts an
    # 'ask' into a self-correcting 'deny', and only for love_ units.
    daemon_unit = find_journalctl_daemon_unit(command)
    if daemon_unit is not None:
        return decide("deny", journalctl_daemon_unit_deny_reason(daemon_unit))

    # A recursive grep of this repo for one plain word, which the log says is the
    # commonest hand-run shape there is. The named search answers it as records
    # rather than as printed lines, so the redirect removes the pipe as well as
    # the command. Unlike the floors above, grep IS allow-listed, so this one
    # converts an 'allow' into a 'deny' - which is why the slice is drawn as
    # narrowly as find_repo_plain_recursive_grep draws it, and why the guard
    # corpus pins the commands that must still be allowed.
    grep_word = find_repo_plain_recursive_grep(command)
    if grep_word is not None:
        return decide("deny", repo_plain_recursive_grep_deny_reason(grep_word))

    # The same shape aimed at the memory notes, which are their own folder
    # outside this repo and have their own named search. Worth its own redirect
    # rather than none: searching the notes before re-deriving something is the
    # habit the instructions ask for, and it should not cost a folder typed out.
    memory_word = find_memory_plain_recursive_grep(command)
    if memory_word is not None:
        return decide("deny", memory_plain_recursive_grep_deny_reason(memory_word))

    # A line that is nothing but `cat` handed this repo's own sources - three
    # quarters of everything cat received over the last fortnight. Like the two
    # greps above and unlike the floors before them, cat IS allow-listed, so
    # this converts an 'allow' into a 'deny'; the slice is drawn to the one
    # shape function_read_multiple answers exactly, and the corpus pins the
    # reads that must still go through.
    cat_names = cat_js_source_function_names(command)
    if cat_names is not None:
        return decide("deny", cat_js_source_deny_reason(cat_names))

    # Same floor-instead-of-prompt reasoning again, applied to a loop that sits
    # and waits for a background task's output file to fill: the harness
    # re-invokes the caller when that command exits, so the loop is answering a
    # question nobody had to ask. See task_output_poll_loop_path for why the
    # tell is the tasks folder rather than the loop.
    poll_path = task_output_poll_loop_path(command)
    if poll_path is not None:
        return decide("deny", task_output_poll_loop_deny_reason(poll_path))

    safe_verbs = load_safe_verbs()
    safe_exact_commands = load_safe_exact_commands()
    if not safe_verbs and not safe_exact_commands:
        return

    # Before the allow decision, because every git verb is granted and so a move
    # that may not run unasked would be approved before anything below read it.
    if git_mv_touches_deciding(command):
        return decide("deny", GIT_MV_DECIDING_DENY_REASON)

    if git_reflog_read_is(command):
        return decide("deny", GIT_REFLOG_READ_DENY_REASON)

    lookalike = LOOKALIKE_SEMICOLON_RE.search(command)
    if lookalike:
        return decide("deny", lookalike_semicolon_deny_reason(lookalike.group(1)))

    if snapshot_detached_checkout_is(command):
        return decide("allow", (
            "Auto-approved: a detached checkout of a scratch worktree "
            "under /dev/shm, which moves no branch and discards only "
            "that worktree's own state."
        ))

    try:
        safe = is_safe(command, safe_verbs, safe_exact_commands)
    except Unsupported:
        safe = False

    if safe:
        return decide("allow", (
            "Auto-approved: every command in this sequence/for-loop "
            "uses a verb already in permissions.allow."
        ))

    detached = detached_jobs_as_sequence(command)
    if detached is not None:
        try:
            detached_safe = is_safe(detached, safe_verbs, safe_exact_commands)
        except Unsupported:
            detached_safe = False
        if detached_safe:
            return decide("allow", (
                "Auto-approved: a `setsid`/`nohup` job sent to the "
                "background, whose every command uses a verb already in "
                "permissions.allow."
            ))
        # After the allow just above, so only a prompt becomes a reword.
        log_targets = detached_log_outside_scratchpad(
            detached, safe_verbs, safe_exact_commands
        )
        if log_targets:
            return decide("deny", detached_log_deny_reason(log_targets))

    # A writer that may never be granted, called where its granted, checked
    # twin would do. After the allow decision, so it only ever turns a prompt
    # into a redirect Claude can act on; the twin's own refusal is what
    # escalates a genuinely dangerous edit to the human. See
    # edit_safe_twin_reason.
    twin_reason = find_edit_safe_twin_reason(command, safe_verbs)
    if twin_reason is not None:
        return decide("deny", twin_reason)

    # The hand-made spelling of function_temp_write. After the allow decision
    # for the same reason as the redirect above. See find_js_to_temp_copy.
    temp_copy_name = find_js_to_temp_copy(command)
    if temp_copy_name is not None:
        return decide("deny", js_to_temp_copy_deny_reason(temp_copy_name))

    # A text replace in a function's file, which the draft-and-promote route
    # makes unasked. Same placement and reason. See find_js_text_replace.
    text_replace_name = find_js_text_replace(command)
    if text_replace_name is not None:
        return decide("deny", js_text_replace_deny_reason(text_replace_name))

    # An ffmpeg making a picture only to look at, which the Read tool or a
    # granted function gives unasked. See find_ffmpeg_preview.
    if find_ffmpeg_preview(command):
        return decide("deny", ffmpeg_preview_deny_reason())

    # An ffmpeg measuring a band's loudness, which a granted function gives
    # unasked. Same placement and reason. See find_ffmpeg_band_loudness.
    if find_ffmpeg_band_loudness(command):
        return decide("deny", ffmpeg_band_loudness_deny_reason())

    # An ffmpeg echoing a song's ending, which a granted function writes
    # unasked. Same placement and reason. See find_ffmpeg_echo_tail.
    if find_ffmpeg_echo_tail(command):
        return decide("deny", ffmpeg_echo_tail_deny_reason())

    # A lyric video's upload through the open upload, which a granted twin
    # makes unasked. Same placement and reason. See find_lyric_video_upload.
    if find_lyric_video_upload(command):
        return decide("deny", lyric_video_upload_deny_reason())

    # A lyric video's title and words through the open writer, which a
    # granted twin writes unasked while the video is private. Same placement
    # and reason. See find_lyric_video_described.
    if find_lyric_video_described(command):
        return decide("deny", lyric_video_described_deny_reason())

    # One video's delete through the open delete, which a granted twin makes
    # unasked for a replaced private copy. Same placement and reason. See
    # find_youtube_video_delete.
    if find_youtube_video_delete(command):
        return decide("deny", youtube_video_delete_deny_reason())

    # A grep -l feeding a while-read loop, which one grep answers unasked.
    # Same placement and reason. See find_grep_list_while_read.
    if find_grep_list_while_read(command):
        return decide("deny", grep_list_while_read_deny_reason())

    # A filed answer found by "newest first", which may be a peer's. See
    # find_ai_result_newest.
    if find_ai_result_newest(command):
        return decide("deny", ai_result_newest_deny_reason())

    # A call some granted function already makes with these exact inputs.
    # After the allow decision, so it only ever turns a prompt into the
    # approved command that does the same thing. See fixed_call_twin.
    fixed_twin = fixed_call_twin(command)
    if fixed_twin is not None:
        fn, args, twin = fixed_twin
        return decide("deny", fixed_call_twin_deny_reason(fn, args, twin))

    # A copy into scripts/temp of a file that could have been made there.
    # After the allow decision, so it only turns a prompt into the approved
    # route. See cp_into_scripts_temp.
    if cp_into_scripts_temp(command):
        return decide("deny", cp_into_scripts_temp_deny_reason())

    # A dispatcher call caught in a file the caller made for it, when the
    # command had already written that file itself. Unlike the floors above
    # this one sits after the allow decision, which is what keeps it honest:
    # the redirect targets that are already approved - the session scratchpad,
    # scripts/temp - returned allow a few lines up and never arrive here, so
    # this can only convert a prompt into a redirect Claude can act on.
    redirect_target = ai_output_redirect_target(command)
    if redirect_target is not None:
        return decide("deny", ai_output_redirect_deny_reason(redirect_target))

    taken_away = ai_input_taken_away_chain(command)
    if taken_away is not None:
        bare, fn, target = taken_away
        return decide("deny", ai_input_taken_away_deny_reason(bare, fn, target))

    stripped = time_subshell_stripped(command, safe_verbs, safe_exact_commands)
    if stripped is not None:
        return decide("deny", (
            "Drop the parentheses and run this instead - it is "
            "already approved, so it needs no human at all:\n"
            f"  {stripped}\n"
            "`time` runs its command in a subshell either way, so "
            "the timing is the same; the parentheses only add a "
            "shape this hook does not parse. (They would be worth "
            "keeping around a `cd` or an assignment, or in `( time "
            "CMD ) 2>&1 | ...` where they decide whose stderr the "
            "redirect catches - none of which is the case here.)"
        ))

    hoisted = arithmetic_substitutions_hoisted(command, safe_verbs, safe_exact_commands)
    if hoisted is not None:
        return decide("deny", (
            "Run this instead - it is already approved, so it needs no "
            "human at all:\n"
            f"  {hoisted}\n"
            "This hook never reads a command run from inside `$(( ))`, so "
            "each one is set into a variable just before its statement and "
            "the arithmetic reads the variable. It runs at the same point, "
            "and bash reads a variable in arithmetic as the expression its "
            "value spells, so the answer is the same."
        ))

    finish = finish_baseline_split(command, safe_verbs, safe_exact_commands)
    if finish is not None:
        return decide("deny", (
            "Run these instead - each is already approved, so neither needs "
            "a human at all:\n"
            f"  {finish['rewritten']}\n"
            "  node scripts/ai.mjs qa_gate_run   (in the background - it "
            "runs for half an hour or more)\n"
            "The finishing command can never be granted: it takes arguments "
            "and runs the whole gate, which reaches steps that run code and "
            "delete folders. The first line is its commit half, filed under "
            "the same command name; the second is its gate half. What peers "
            "changed since your baseline is "
            f"`git diff --stat {finish['baseline']} HEAD`."
        ))

    as_cat = cp_plain_as_cat(command, safe_verbs, safe_exact_commands)
    if as_cat is not None:
        return decide("deny", (
            "Run this instead - it is already approved, so it needs no "
            "human at all:\n"
            f"  {as_cat}\n"
            "`cp` has no rule outside Claude's own temp folders, but `cat "
            "SRC > DEST` is approved wherever the reader may read SRC and "
            "the redirect may land, and it writes the same bytes. (Only "
            "offered for a plain two-path copy into a file, never a folder, "
            "and only when the reworded command passes on its own.)"
        ))

    split = splittable_statements(command, safe_verbs, safe_exact_commands)
    if split is not None:
        trusted, blocked = split
        return decide("deny", (
            "Run this as separate Bash calls instead of one chain - "
            "it splits cleanly, so there is no need to ask the human "
            "about the whole thing.\n"
            + "".join(f"  already allowed: {t}\n" for t in trusted)
            + f"  needs its own call: {blocked}\n"
            "The allowed parts run with no prompt at all. The last "
            "one is then a single plain command rather than a chain, "
            "which is both easier to approve and, if it is a "
            "`node scripts/ai.mjs <fn>` call, something that can be "
            "granted once by name and never asked about again - a "
            "chain never can be."
        ))

    if dispatcher_name_variable_is(command, safe_verbs, safe_exact_commands):
        return decide("deny", DISPATCHER_NAME_VARIABLE_DENY_REASON)

    if refused_piece_is_curl(command, safe_verbs, safe_exact_commands):
        return decide("deny", (
            CURL_HELPER_DENY_LEAD
            + untrusted_piece_advice(command, safe_verbs, safe_exact_commands)
        ))

    verb = matched_leading_verb(command, safe_verbs)
    if verb is not None and verb_matched_mid_word(command, verb):
        person_only = person_only_function_named(command)
        if person_only is not None:
            return decide("ask", (
                f"{person_only} always needs a person: it is on the "
                "person-only list (functions_outside_irreversible_seams), "
                "so no grant will ever be accepted for it - asking for "
                "one is refused every time. Check what it is about to "
                "do (for a new function, read its source first), then "
                "approve this once."
            ))
        # The agent can try the grant itself (permission_grant_add_auto
        # refuses anything unsafe), and a prompt shows its reason to the human
        # alone, so the agent would never learn that. Sending it back only
        # turns a prompt into a refusal; it can never let anything run. Only a
        # chain: the hint's fallback is "run it as its own call", so refusing
        # the call on its own too would leave the agent no road to the human.
        if (
            len(list(statements_words(command))) > 1
            and untrusted_piece_fix_known(command, safe_verbs, safe_exact_commands)
        ):
            return decide("deny", (
                REWORD_DENY_LEAD
                + untrusted_piece_advice(command, safe_verbs, safe_exact_commands)
                + open_twin_advice(command)
            ))
        return decide("ask", (
            f"The allow rule {verb!r} matches this command only as a "
            "text prefix of a longer word, so the thing actually "
            "being run has no grant of its own. There is nothing to "
            "split here and rewording will not help - this is a "
            "different command that shares an opening with a trusted "
            "one. If it should run unprompted, grant it by its own "
            "full name (`node scripts/ai.mjs permission_grant_add "
            "<fn>`); otherwise it is fine to approve once."
            + open_twin_advice(command)
        ))

    # A line opening on no allowed verb (`S=…; … | tee …`) gets only the tee
    # rewording: every other known fix was tuned for lines opening on a verb,
    # and widening them all sent ungranted uploads back instead of to a person.
    if (
        verb is not None
        and untrusted_piece_fix_known(command, safe_verbs, safe_exact_commands)
    ) or (
        verb is None
        and refused_piece_program(command, safe_verbs, safe_exact_commands) == "tee"
    ) or (
        # A Chrome screenshot has a granted named twin; nothing else of
        # Chrome's is sent back, so a real browser launch still asks.
        verb is None
        and refused_piece_program(command, safe_verbs, safe_exact_commands) in CHROME_VERBS
        and "--screenshot" in command
    ):
        return decide("deny", (
            REWORD_DENY_LEAD
            + untrusted_piece_advice(command, safe_verbs, safe_exact_commands)
        ))

    refused_program = refused_piece_program(command, safe_verbs, safe_exact_commands)
    if refused_program in AWK_TEXT_TOOLS:
        return decide("deny", awk_text_tool_deny_reason(refused_program))

    substituted = chain_substitution_refused_piece(command, safe_verbs, safe_exact_commands)
    if substituted is not None:
        return decide("deny", (
            "Nothing ran. Part of this chain or loop has no rule, so it comes "
            "back to you rather than making the human read every line.\n"
            f"  no rule of its own: {substituted}\n"
            "Decide whether that part is needed at all: look for a named command "
            "first (`node scripts/ai.mjs functions_search <words>`). A loop can "
            "become a scripts/temp script run sandboxed. If the part is still "
            "needed, run the rest as its own call and that part alone, where it "
            "will ask the human, who then reads one short command. Only `cd` "
            "carries between calls, and a later part may rely on an earlier one."
            + untrusted_piece_advice(command, safe_verbs, safe_exact_commands)
        ))

    long_chain = chain_unknown_pieces(command, safe_verbs, safe_exact_commands)
    if long_chain is not None:
        trusted, blocked = long_chain
        return decide("deny", (
            "Nothing ran. Part of this chain has no rule, so it comes back to "
            "you rather than making the human read every line.\n"
            + "".join(f"  already allowed: {t}\n" for t in trusted)
            + "".join(f"  no rule of its own: {b}\n" for b in blocked)
            + "Run the allowed parts as their own call. Then decide whether each "
            "other piece is needed at all: look for a named command first "
            "(`node scripts/ai.mjs functions_search <words>`). If one is still "
            "needed, run it alone, in the order the chain had it: it will ask "
            "the human, who then reads one short command. Only `cd` carries "
            "between calls, and a later piece may have relied on an earlier one."
            + untrusted_piece_advice(command, safe_verbs, safe_exact_commands)
        ))

    if verb is not None:
        return decide("ask", (
            f"This starts with the allowed verb {verb!r} but also "
            "carries chained or unparsed content (a pipe, ';', "
            "'$(...)', redirection, or a not-yet-trusted verb) that "
            "can't inherit that verb's trust, so it needs a real "
            "look. If it splits cleanly, prefer rewording into "
            "separate Bash calls with one already-allowed verb each "
            "(or chain only allow-listed verbs with '&&'/';'); "
            "otherwise it's fine to approve."
            + untrusted_piece_advice(command, safe_verbs, safe_exact_commands)
        ))

    # Reached only when no allow rule matched at all - load_safe_verbs() reads
    # settings.json AND settings.local.json, so `verb is None` means nothing
    # granted this. That is what makes asking here safe rather than an ask
    # floor overriding somebody's grant: the alternative to this branch is the
    # native engine prompting with no message, not the command running.
    twin_call = path_taking_name_twin_call(command)
    if twin_call is not None:
        fn, twin, name = twin_call
        return decide("ask", path_taking_name_twin_ask_reason(fn, twin, name))

    pattern = pkill_advice_pattern(command)
    if pattern is not None:
        return decide("ask", pkill_advice_ask_reason(pattern))

    # A script file run whole: nothing here reads it, so the prompt would
    # otherwise show two words and no reason. See script_file_note.
    note = script_file_note(command.split(), command)
    if note:
        return decide("deny", REWORD_DENY_LEAD + note)


if __name__ == "__main__":
    main()
