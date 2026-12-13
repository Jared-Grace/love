import { g_verify_loop_check_chapters } from "./g_verify_loop_check_chapters.mjs";
export async function g_verify_loop_check_book(chapter_code) {
  "Loop state for one book only, for a writer of its own: the same answer the shared loop check gives, over that one book. List the book in held_books.txt so the shared loop check leaves it to this writer.";
  let r = await g_verify_loop_check_chapters([chapter_code]);
  return r;
}
