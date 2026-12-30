# g arcs: method, passes, and how to repeat them

An **arc** is one person in one chapter: their trouble, then conversations where each turn is an opener, what they say, a passage that answers it, and what they say after. Stored outside git at `/home/j/a/user/storage/function/g_arc_write/<CH>.json` as `{chapter_code, arcs:[{index, arc}]}`. Filing the same index again **replaces** that person (the old one is kept as a previous version).

This note is the durable copy of the method. Working copies live in `scripts/temp/` (gitignored, cleared by `scripts_temp_delete`) — if they are gone, rebuild them from what is written here.

## Rules that decide content (the human's rulings)

- **Fit:** `js/g_arc_prompt_fit_lines.mjs` is the list of how a passage must fit what a person says. Read the file itself; it grows. The person never recites the passage — they say the plain, everyday version.
- **Quote marks mean word-for-word** (2026-12-16): text in "double quotes" is one unbroken piece of the turn's referenced verse. Any word, even a banned one, may stay inside such a quote; your own words follow the word lists.
- **Neighbour chapters** (2026-12-17): a person filed under X may cite X and the chapter on either side in the same book (`g_arc_chapter_codes_neighbours`, `g_arc_chapter_passages_neighbours`). Use X's own usable verses first.
- **Doctrine: follow the text, and where it is unclear take no side** (2026-12-18; the same rule as sermons). `data/g_doctrine_issues.json` lists 59 disputed questions, each with `text_clear` (say it plainly) and `text_open` (say nothing either way). Example clear: God makes a way of escape with every temptation (1 Cor 10:13), so no person may end up agreeing that we cannot stop sinning. Example open: whether "household" baptisms included babies. A person may voice an error in a `before` line only if the passage answers it and the `after` corrects it. The rule is the last line of `g_arc_prompt_fit_lines`, so the writer and the reviser both see it. Checking existing arcs takes reading; a word scan (`scripts/temp/arc_doctrine_scan.mjs`) finds candidates but mostly verse-derived lines. Known hit: 1SA15, index 47, conversation 1 turn 8 ("I cannot obey fully" answered as though true).
- **Hard passages:** skip genealogies, name lists, greetings, and anything unsuited to a child or to the no-persecution / no-ruler rules. Fewer people only where gentle verses run out — never to save tokens.
- **Names are not fixed to a person** (2026-12-17): the pool index's nickname is a label; a game picks names when it places arcs.
- **Review is breadth-first:** one pass over every arc, faults queued, the next pass only after every arc has had the one before.

## Arc shape and style

`{occupation, trouble, summary, conversations:[{catch_up, turns:[{opener, before, reference, after, believes}]}]}`. Conversation 1 uses unbeliever openers in order ("how are you", "what do you believe", "the gospel"); later ones use disciple openers ("how are you", "how is your walk with God", "how is ministering to your neighbour going"). Same-opener turns sit back to back. Exactly one turn has believes "yes" — **wherever this person's story leads them to believe, in any conversation** (decided 2026-12-19). Until that turn every opener is an unbeliever opener, so a conversation before it uses only those. The first draft put it on the last gospel turn of conversation 1 for 5996 of 5998 people; that came from this note's earlier wording, not from the prompt, and made every arc one template (audit: scripts/temp/arc_design_audit.md). **Leaders believe early**, so most of the arc is discipling before they are appointed (1 Tim 3:6, not a new convert).
- **Arc length is exact** (decided 2026-12-19, picked because the human was unsure): `g_arc_person_assert` refuses any other count, because the player meets the person exactly that many times. The prompt's old "a target, not a quota" / "a short arc is fine" contradicted that and was reworded to "exact, filled with turns that follow from the arc, never filler". Rejected reading: let an arc fall short and have the game cope with a person who has nothing left to say — that needs game behaviour nobody has designed. First catch_up is "". `reference` is copied exactly from the offered passage groupings. The turn count must equal the prompt's "Aim for" line.

Readable by a child of 6, 1–2 sentences. No names of people or places, no time of day, weather, persecution, soldiers or rulers; nothing about the player; the player never saw Jesus. Each person in a chapter has a distinct trouble and a distinct central passage. Banned words, with plain twins: `js/words_reached_for_plain.mjs`; also flagged: night, morning, evening, today, yesterday, tomorrow, rain, sun, soldier(s), king, ruler(s).

## Writing one person (repeatable steps)

1. People count = `npcs` from `g_arc_lengths`. Next index: `node scripts/ai.mjs g_arc_person_next <CH>`; nickname: `g_npc_nickname <index>`.
2. Prompt: `node scripts/ai.mjs g_arc_prompt_chapter <CH> <Nick>` (passages in `[ref] text` lines, the person's facts, the "Aim for" turn count).
3. Draft to `scripts/temp/arc_<CH>_<Nick>.json`.
4. Check (style, quotes, filing) — see *Checkers*; all must be clean.
5. File: `node scripts/ai.mjs g_arc_write_temp <CH> <Nick>` (reads that exact path). Confirm with `g_arc_written_indexes <CH>`.

## Checkers

Repo functions (durable): `g_arc_file_check` (what filing would refuse), `g_arc_written_gate_run` (every stored arc still files), `g_arc_shared_steps_gate_run` (repeated scenes, below).

Still sandboxed scripts in `scripts/temp/` — rebuild from these descriptions if lost, and promote them to functions when touched:
- `arc_check.mjs <file>` — banned/flagged words outside quotes (with endings s/d/ed/ing/ly/es), in turns, summary, trouble and catch_up; arc shape.
- `arc_quote_check_store.mjs [CH…]` — every quoted span in before/after must appear, normalised (lowercase, letters/digits/apostrophes), inside the referenced verse's text (`scripture` of the passage from `g_arc_chapter_passages_neighbours`, keyed by `g_passage_reference`). `arc_quote_check.mjs <file>` is the per-draft version.
- `arc_shared_check.mjs <CH…>` — `g_arc_shared_steps_gate_run` for chosen chapters, with nicknames.
- `arc_npcs_vs_written.mjs` — chapters whose filed people count differs from `npcs`. `arc_combine_todo.mjs` — skipped and short chapters.
- `arc_refs_used.mjs <CH>` — how often each passage is already used in a chapter.
- `arc_banned_scan.mjs` — the word lists over the whole store.

## Passes so far

| # | Dates | What | Result |
|---|---|---|---|
| 1 | to 2026-12-17 | First draft, NT then OT, chapter by chapter, background agents | 1119 of 1189 chapters; 70 skipped as hard |
| 1b | 2026-12-17 | Skipped chapters filled using neighbour chapters | 1189 of 1189; `g_arc_written_gate_run` clean |
| 1c | 2026-12-18 | Inexact quotes made exact (or quote marks dropped) | 467 → 0 (`arc_quote_check_store.mjs`) |
| 2a | 2026-12-18 | Repeated scenes: trial on 10 chapters (JAS05 GEN22 PSA023 MAT05 ROM08 JHN03 LUK15 EXO14 1SA17 RUT01) — break a run by giving one person a different fitting passage, or by reordering same-opener turns; re-check, since fixing one run uncovers the next | 41 → 0 (`arc_shared_check.mjs`); ~41 turns changed; ~120k tokens |
| 2b | 2026-12-18 | Fit trial on 10 chapters (JDG09 PRO27 TIT03 1CH28 JOB34 LEV26 1SA02 EZK27 NUM33 PSA061): judge every turn by the fit rules; swap the reference where another passage answers, else rewrite `before` minimally. Swapping alone fixed ~3% of misfits — filler lines ("She listened.") have no answering passage, so nearly every fix rewrites the line. Gospel turns ("Jesus died?" + any verse + "Yes.") were systemic; rewritten so the verse answers and `after` states the gospel. LEV26 conv 1 still uses Israel's group covenant as personal promises (not reworked) | ~1150 of ~2340 turns misfit, nearly all rewritten; quotes 0 bad; shared steps 68 → 31; hand re-read of 40 random later turns: ~26 fit, ~10 weak, ~4 miss (was 38% miss); 102k subagent tokens measured (agent guessed 20–65k a chapter) |
| 3 | 2026-12-19 → | Rewrite of every NT convert from the FULL prompt (the first draft was one template), one agent at a time, 2 chapters each. The brief, the editing steps for page notes, and the check scripts are saved in [g_arc_rewrite.md](g_arc_rewrite.md) and `g_arc_rewrite_checks/`; chapters done are listed in `g_arc_rewrite_done.txt` | running: MAT01 to 2CO08 done |
| 2d | 2026-12-18 → | Fit pass over the New Testament, one agent at a time, 10 chapters a batch, same brief as 2c. Progress marker: a chapter is done when `scripts/temp/arc_fit_fixes_<CH>.json` exists (`[]` if nothing changed); `arc_fit_nt_next.mjs <count>` lists the next chapters without one. scripts/temp is gitignored and can be cleared, so losing it means redoing — an estimate of ~10.5k tokens a chapter | running |
| 2c | 2026-12-18 | Fit trial 2, same method, 10 chapters (MAT10 ACT16 ROM12 HEB06 2KI04 ISA44 EXO20 PSA086 JER06 EZK07), agent reusing 2b's temp tools (`arc_fit_view.mjs`, `arc_fit_apply.mjs`, fixes in `arc_fit_fixes_<CH>.json`). Judgment chapters (EZK07) are worst: lines rewritten to say what the verse says. Some rewritten lines turn into questions shaped to the verse ("Why is our home so glad?") — near the no-recite line | ~1390 of ~2550 turns misfit, nearly all rewritten; quotes 0 bad; shared steps 33 → 18; hand re-read of 30 random later turns: ~24 fit, ~5 weak, 1 miss; **108,838 subagent tokens measured** — with 2b, ~10.5k a chapter, so ~12.5M for the remaining ~1169 chapters; ~35 min a 10-chapter batch |

Trial findings: the runs come from shared templates (gospel: "Jesus died? / Jesus rose?"; neighbour: "asked about Jesus / believes now / we pray"). The weaker problem the run check can't see: after the first conversation, some passages don't answer the line at all (RUT01: "Jesus rose?" answered with the barley harvest, 1:22). **Fit count, 2026-12-18** (`arc_fit_sample.mjs <count> <seed> <conv1|later>`, seeds 7 and 11, read by hand: does the verse plainly answer what the person said?): later conversations 60 turns — 24 fit, 13 weak, 23 miss (38%); first conversation 30 turns — 13 fit, 10 weak, 7 miss (23%). Projected ~90k of ~276k turns miss. The misses are mostly 2–4 word filler lines in later conversations ("I love Him.", "I am happy.", "We pray together.") paired with any verse, plus verses with nothing to give (Num 33:14 a campsite for "I grumble all day"). Cause is structural: a person needs up to 63 turns from one chapter's passages. Turn-by-turn repair is unaffordable at this scale (the trial ran ~3k tokens a changed turn); a fix needs a design decision first. An empty `after` is by design (`g_arc_answer_fields`: empty when the person carries straight on), not a fault.

**Open after pass 1:** 481 chapters are short of their `npcs` (1390 people); `g_arc_shared_steps_gate_run` fails 4726 pairs in 973 chapters (two people walked through the same openers answered by the same passages, back to back, past the chance limit). The model's own queue of pass-two items is in the memory note `project_arc_review_two_passes`.

**How each pass is run:** one brief (this note plus the pass's own goal), handed to one background agent per slice of chapters; the agent edits only the turns its pass is about, re-runs the pass's checker per chapter until clean, and files with `g_arc_write_temp`. Add a row above when a pass finishes, with the checker that proves it.
