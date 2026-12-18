import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { path_join } from "./path_join.mjs";
import { g_arc_feedback_add_chapter_file } from "./g_arc_feedback_add_chapter_file.mjs";
export async function g_arc_feedback_add_chapter_notes_temp(
  chapter_code,
  notes_kind,
) {
  "Put a chapter's notes of one kind, drafted at scripts/temp/<notes_kind>_notes_<chapter_code>.json, against the lines people say before the player answers.";
  "$plain chapter_code";
  "the code is a chapter's name, like TIT01, from the Bible's own book and chapter numbering. It names a store entry and a scratch file, and nothing that runs.";
  "$plain notes_kind";
  "the kind is one lowercase word naming which reading the notes came from - fit, weight - and so which scratch file holds them. It names a file and nothing that runs.";
  ("THE PATH IS FIXED, NOT PASSED, so this command can be granted: a path parameter would let one grant read any file, which is why ",
    fn_name("g_arc_feedback_add_chapter_file"),
    " always asks the human. Both words are checked before any file is read - the code capital letters and digits, the kind lowercase letters and digits - so neither can steer the read outside scripts/temp.");
  let code_plain = /^[A-Z0-9]+$/.test(chapter_code);
  if (not(code_plain)) {
    throw new Error(
      `chapter code must be capital letters and digits: ${chapter_code}`,
    );
  }
  let kind_plain = /^[a-z0-9]+$/.test(notes_kind);
  if (not(kind_plain)) {
    throw new Error(
      `notes kind must be lowercase letters and digits: ${notes_kind}`,
    );
  }
  let file_path = path_join([
    "scripts",
    "temp",
    `${notes_kind}_notes_${chapter_code}.json`,
  ]);
  let r = await g_arc_feedback_add_chapter_file(chapter_code, file_path);
  return r;
}
