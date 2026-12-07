import { arguments_assert } from "./arguments_assert.mjs";
import { private_names_watched } from "./private_names_watched.mjs";
import { folder_private_path } from "./folder_private_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { git_folder_run } from "./git_folder_run.mjs";
import { not_equal } from "./not_equal.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { text_word_start_regex } from "./text_word_start_regex.mjs";
import { git_folder_grep_case_blind_paths } from "./git_folder_grep_case_blind_paths.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
export async function git_diff_private_names_found(folder, since) {
  "$plain folder";
  "$plain since";
  "Which files gained, between commit since and the folder's newest commit, a line naming somebody this machine talks to on Messenger: a whole name (its words side by side, joined by up to three other marks, so 'first last', 'first_last' and 'first|last' all count), the number of their conversation, or one word of a name that is rare in the repository. Answers the files, how each was found, and which person on the private list - never the word itself.";
  "★ THE ANSWER NEVER SPELLS THE NAME. It is printed by a push that runs every few minutes and lands in logs and pasted messages; saying the word would be one more copy of what it guards. The person's place on the private list is enough to look it up on this machine.";
  "★ ONE WORD OF A NAME COUNTS ONLY WHERE IT IS RARE: a word held by five files or more at the newest commit is taken as an ordinary word (a painter, an apostle, love), because this repository teaches the Bible and most first names live in it. The rare test is asked only of words the new lines actually hold, so it costs a search per such word, not per name.";
  "★ ONLY ADDED LINES ARE READ: a line taken out is the cure, not the leak.";
  "Places a word is allowed to stay are read from the private file purge/names_allowed.json, rows of {word, paths}, the same shape as the purge list; it may be missing, which means nothing is excused.";
  arguments_assert(arguments, 2);
  let people = await private_names_watched();
  let allowed_path = folder_private_path("purge/names_allowed.json");
  let allowed = (await file_exists(allowed_path))
    ? await file_read_json(allowed_path)
    : [];
  ("★ A ROW MAY NAME A PERSON BY THEIR CHAT ID INSTEAD OF A WORD (2026-12-07): a find is reported by place on the list and never by name, so the one who excuses it is never shown the word; the id is what the list itself keys a person by, and it sits only in the private file.");
  function excused(word, person, path) {
    function row_allows(row) {
      let same = not_equal(row.word, undefined)
        ? equal(row.word, word)
        : equal(row.id, people[person].id);
      let r2 = same && row.paths.includes(path);
      return r2;
    }
    let r = allowed.some(row_allows);
    return r;
  }
  let pairs = new Map();
  let singles = new Map();
  let ids = new Map();
  function index_person(p, at) {
    for (let i = 0; less_than(i + 1, p.all.length); i++) {
      pairs.set(p.all[i] + " " + p.all[i + 1], at);
    }
    for (let w of p.words) {
      singles.set(w, at);
    }
    if (/^\d{9,}$/.test(p.id)) {
      ids.set(p.id, at);
    }
  }
  people.forEach(index_person);
  let diff = await git_folder_run(folder, [
    "diff",
    "-U0",
    "--no-color",
    "--no-ext-diff",
    since,
    "HEAD",
  ]);
  let added = new Map();
  let path = null;
  for (let line of String(diff).split("\n")) {
    if (line.startsWith("+++ ")) {
      path = line.startsWith("+++ b/") ? line.slice(6) : null;
      ("★ FILES THAT CANNOT HOLD A LEAK ARE NOT READ (2026-12-07): the English word list, the built pages (made from code that is read anyway), and Bible text in every form held 21 of 31 whole names in six weeks, every one ordinary words. Both real leaks so far sat in hand-written code - a test and a comment - and those are still read.");
      function skips(prefix) {
        let r = not_equal(path, null) && path.startsWith(prefix);
        return r;
      }
      let combined = text_combine_multiple([
        "js/",
        fn_name("bible_glyph_chapter"),
      ]);
      let skipped = [
        "web/assets/english/words.json",
        "web/public/",
        "web/assets/bible",
        "data/bible",
        combined,
        "data/given/lyric_videos/",
      ].some(skips);
      if (skipped) {
        path = null;
      }
      continue;
    }
    if (not_equal(path, null) && line.startsWith("+")) {
      added.set(path, (added.get(path) || "") + line.slice(1) + "\n");
    }
  }
  let rare = new Map();
  async function rare_is(word) {
    let b = rare.has(word);
    if (not(b)) {
      ("★ A NAME IN ANOTHER SCRIPT IS COUNTED WHEREVER IT SITS (2026-12-06): the word-start pattern takes only Latin letters and threw on the first Persian name on the list. Matched anywhere, such a word can only be found in more files, so it can only be taken as ordinary more often - a rare word missed, never a push held for nothing. Its letters mean nothing special to a pattern, so it is safe to hand over as it is.");
      let plain = /^[a-z0-9_]+$/.test(word);
      let pattern = plain ? text_word_start_regex(word) : word;
      let holding = await git_folder_grep_case_blind_paths(folder, pattern);
      let l = less_than(holding.length, 5);
      rare.set(word, l);
    }
    let r3 = rare.get(word);
    return r3;
  }
  let rare_pairs = new Map();
  async function rare_pair_is(first, second) {
    let key = first + " " + second;
    let b2 = rare_pairs.has(key);
    if (not(b2)) {
      let plain = /^[a-z0-9_]+$/.test(first) && /^[a-z0-9_]+$/.test(second);
      let pattern = plain
        ? "\\b" + first + "[^[:alnum:]]{0,3}" + second
        : first + ".{0,3}" + second;
      let holding = await git_folder_grep_case_blind_paths(folder, pattern);
      let l2 = less_than(holding.length, 5);
      rare_pairs.set(key, l2);
    }
    let r4 = rare_pairs.get(key);
    return r4;
  }
  let found = [];
  for (let [file, text] of added) {
    let lower = text.toLowerCase();
    let seen = new Set();
    function note(kind, person, word) {
      let key = kind + " " + person;
      if (seen.has(key) || excused(word, person, file)) {
        return;
      }
      seen.add(key);
      found.push({
        path: file,
        kind,
        person,
      });
    }
    let runs = lower.match(/\p{L}+|[^\p{L}\s]{0,3}|\s+/gu) || [];
    let words_in_order = [];
    let gap_ok = [];
    let gap = "";
    for (let piece of runs) {
      if (/^\p{L}+$/u.test(piece)) {
        let le = less_than_equal(gap.length, 3);
        gap_ok.push(le);
        words_in_order.push(piece);
        gap = "";
      } else {
        gap = gap + piece;
      }
    }
    for (let i = 0; less_than(i + 1, words_in_order.length); i++) {
      let pair = words_in_order[i] + " " + words_in_order[i + 1];
      ("★ A WHOLE NAME COUNTS ONLY WHERE IT IS RARE TOO (2026-12-06): the first run over six weeks found 933 whole names, because about 2,800 people's names include pairs this repository says all the time in its Bible text and its built pages. A pair held by five files or more at the newest commit is ordinary words; a person's name in one test file is not.");
      if (
        gap_ok[i + 1] &&
        pairs.has(pair) &&
        (await rare_pair_is(words_in_order[i], words_in_order[i + 1]))
      ) {
        let v = pairs.get(pair);
        note("whole name", v, words_in_order[i]);
      }
    }
    for (let digits of lower.match(/\d{9,}/g) || []) {
      if (ids.has(digits)) {
        let v2 = ids.get(digits);
        note("conversation number", v2, digits);
      }
    }
    for (let w of new Set(words_in_order)) {
      if (singles.has(w) && (await rare_is(w))) {
        let v3 = singles.get(w);
        note("rare name word", v3, w);
      }
    }
  }
  let r = {
    since,
    people: people.length,
    files: added.size,
    found,
  };
  return r;
}
