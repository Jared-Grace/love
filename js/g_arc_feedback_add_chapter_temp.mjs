import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { path_join } from "./path_join.mjs";
import { g_arc_feedback_add_chapter_file } from "./g_arc_feedback_add_chapter_file.mjs";
export async function g_arc_feedback_add_chapter_temp(chapter_code) {
  "Put a chapter's notes, drafted at scripts/temp/fit_notes_<chapter_code>.json, against the lines people say before the player answers.";
  "$plain chapter_code";
  "the code is a chapter's name, like TIT01, from the Bible's own book and chapter numbering. It names a store entry and a scratch file, and nothing that runs.";
  ("THE PATH IS FIXED, NOT PASSED, so this command can be granted: a path parameter would let one grant read any file, which is why ",
    fn_name("g_arc_feedback_add_chapter_file"),
    " always asks the human. The code is checked to be capital letters and digits before any file is read, so it cannot steer the read outside scripts/temp.");
  let b = /^[A-Z0-9]+$/.test(chapter_code);
  if (not(b)) {
    throw new Error(
      `chapter code must be capital letters and digits: ${chapter_code}`,
    );
  }
  let file_path = path_join([
    "scripts",
    "temp",
    `fit_notes_${chapter_code}.json`,
  ]);
  let r = await g_arc_feedback_add_chapter_file(chapter_code, file_path);
  return r;
}
