import { g_verify_held_2_read } from "./g_verify_held_2_read.mjs";
import { json_to } from "./json_to.mjs";
import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
export async function g_verify_loop_check_held_2_line() {
  "The single line the second held-books writer's monitor polls: compact one-line JSON of the loop state over the books in held_books_2.txt. No argument, so it can be approved once and never ask.";
  let held = await g_verify_held_2_read();
  let object = await g_verify_loop_check_chapters(held);
  let r = json_to(object);
  return r;
}
