import { g_verify_next_across } from "./g_verify_next_across.mjs";
import { g_verify_suggest_read } from "./g_verify_suggest_read.mjs";
export async function g_verify_loop_check_chapters(chapters) {
  "Loop state over the books named: each book's chapter and state, and one action - write, wait or done - through the shared cross-book next-step function.";
  let result = await g_verify_next_across(chapters);
  ("A pending in-app suggestion on any of these chapters takes priority over drafting new verses - the reviewer's feedback leads. Surface it as a suggest action carrying the chapter and key, so the watching monitor wakes the loop to judge and apply it, or reply to it, before writing ahead.");
  for (let book of result.books) {
    let suggestion = await g_verify_suggest_read(book.chapter);
    if (suggestion.text) {
      let r = {
        books: result.books,
        action: "suggest:" + book.chapter + ":" + suggestion.key,
      };
      return r;
    }
  }
  return result;
}
