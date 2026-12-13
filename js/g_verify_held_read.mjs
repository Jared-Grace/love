import { not } from "./not.mjs";
import { g_verify_held_path } from "./g_verify_held_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { file_read_lines_empty_not_is } from "./file_read_lines_empty_not_is.mjs";
export async function g_verify_held_read() {
  "The books held by a writer of their own, from held_books.txt. No file means no book is held.";
  let path = g_verify_held_path();
  let there = await file_exists(path);
  if (not(there)) {
    let r = [];
    return r;
  }
  let held = await file_read_lines_empty_not_is(path);
  return held;
}
