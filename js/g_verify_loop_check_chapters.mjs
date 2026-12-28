import { g_verify_suggest_pending_all } from "./g_verify_suggest_pending_all.mjs";
import { equal } from "./equal.mjs";
import { g_verify_next_across } from "./g_verify_next_across.mjs";
export async function g_verify_loop_check_chapters(chapters) {
  "Loop state over the books named: each book's chapter and state, and one action - write, wait or done - through the shared cross-book next-step function.";
  let result = await g_verify_next_across(chapters);
  ("A pending in-app suggestion on any of these chapters takes priority over drafting new verses - the reviewer's feedback leads. Surface it as a suggest action carrying the chapter and key, so the watching monitor wakes the loop to judge and apply it, or reply to it, before writing ahead.");
  let pending = await g_verify_suggest_pending_all();
  for (let book of result.books) {
    for (let suggestion of pending) {
      if (equal(suggestion.chapter, book.chapter)) {
        let r = {
          books: result.books,
          action: "suggest:" + book.chapter + ":" + suggestion.key,
        };
        return r;
      }
    }
  }
  return result;
}
