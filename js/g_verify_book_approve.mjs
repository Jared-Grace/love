import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_chapters_available } from "./g_verify_chapters_available.mjs";
import { property_get } from "./property_get.mjs";
import { g_verify_chapter_next } from "./g_verify_chapter_next.mjs";
import { g_verify_approval_add } from "./g_verify_approval_add.mjs";
import { add } from "./add.mjs";
import { equal } from "./equal.mjs";
export async function g_verify_book_approve(book_code) {
  "Marks every written passage of one book as reviewed by the human, for a book that was read through before the review page could record it. Passages not written yet are left alone, so a book still being written is not called finished.";
  arguments_assert(arguments, 1);
  let available = await g_verify_chapters_available();
  let codes = property_get(available, "chapters");
  function in_book(code) {
    let left = code.slice(0, 3);
    let r = equal(left, book_code);
    return r;
  }
  let chapters = codes.filter(in_book);
  let count = 0;
  for (let chapter_code of chapters) {
    let state = await g_verify_chapter_next(chapter_code);
    let unreviewed = property_get(state, "unreviewed");
    for (let verse of unreviewed) {
      await g_verify_approval_add(chapter_code, verse);
      count = add(count, 1);
    }
  }
  let r2 = {
    chapters,
    approved: count,
  };
  return r2;
}
