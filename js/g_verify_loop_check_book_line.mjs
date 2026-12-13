import { json_to } from "./json_to.mjs";
import { g_verify_loop_check_book } from "./g_verify_loop_check_book.mjs";
export async function g_verify_loop_check_book_line(chapter_code) {
  "The single line a one-book writer's monitor polls: compact one-line JSON of that book's loop state.";
  let object = await g_verify_loop_check_book(chapter_code);
  let r = json_to(object);
  return r;
}
