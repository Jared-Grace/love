import { g_verify_chapter_next } from "./g_verify_chapter_next.mjs";
import { equal } from "./equal.mjs";
import { g_chapter_code_next } from "./g_chapter_code_next.mjs";
import { g_sermon_generate_chapter_exists } from "./g_sermon_generate_chapter_exists.mjs";
import { not } from "./not.mjs";
export async function g_verify_book_active_chapter(chapter_code) {
  "The chapter of a book the writer is working in: starting from the one named, a chapter whose every passage is written hands on to the next chapter of the same book, until one still has passages to write or the book runs out. Writing does not wait for review, so a chapter written but not yet approved hands on as well; what the human has reviewed is told apart by the approved list each chapter carries.";
  let state = await g_verify_chapter_next(chapter_code);
  while (equal(state.action, "done")) {
    let next_code = g_chapter_code_next(state.chapter);
    let exists = await g_sermon_generate_chapter_exists(next_code);
    if (not(exists)) {
      return state;
    }
    state = await g_verify_chapter_next(next_code);
  }
  return state;
}
