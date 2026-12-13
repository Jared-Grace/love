import { g_verify_held_numbered_read } from "./g_verify_held_numbered_read.mjs";
import { json_to } from "./json_to.mjs";
import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
export async function g_verify_loop_check_held_3_line() {
  "The single line the third held-books writer's monitor polls: compact one-line JSON of the loop state over the books in held_books_3.txt. No argument, so it can be approved once and never ask.";
  let held = await g_verify_held_numbered_read(3);
  let object = await g_verify_loop_check_chapters(held);
  let r = json_to(object);
  return r;
}
