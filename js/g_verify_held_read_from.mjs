import { not } from "./not.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read_lines_empty_not_is } from "./file_read_lines_empty_not_is.mjs";
export async function g_verify_held_read_from(path) {
  "The books in one held list, one chapter code per line. No file means no book is held.";
  let there = await file_exists(path);
  if (not(there)) {
    let r = [];
    return r;
  }
  let held = await file_read_lines_empty_not_is(path);
  return held;
}
