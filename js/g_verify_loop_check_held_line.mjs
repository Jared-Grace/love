import { g_verify_held_1_read } from "./g_verify_held_1_read.mjs";
import { json_to } from "./json_to.mjs";
import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
export async function g_verify_loop_check_held_line() {
  "The single line the first held-books writer's monitor polls: compact one-line JSON of the loop state over the books in held_books.txt, the twin of the shared check that leaves them out. It takes no argument, so it can be approved once and never ask; the books come from the held list rather than from whoever calls it.";
  let held = await g_verify_held_1_read();
  let object = await g_verify_loop_check_chapters(held);
  let r = json_to(object);
  return r;
}
