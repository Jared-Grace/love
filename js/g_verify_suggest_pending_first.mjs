import { g_verify_suggest_namespace } from "./g_verify_suggest_namespace.mjs";
import { firebase_function_chapters_uploaded } from "./firebase_function_chapters_uploaded.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_suggest_read } from "./g_verify_suggest_read.mjs";
export async function g_verify_suggest_pending_first() {
  "The first chapter, in file order, holding a suggestion the reviewer sent and the loop has not handled yet, as the chapter and the passage key; null when none is waiting.";
  "EVERY CHAPTER IS ASKED, not only the ones being written. A reviewer approves older chapters too, and a suggestion sent there was never seen, because the loop only looked at the chapters it was writing.";
  arguments_assert(arguments, 0);
  ("On the bucket a waiting suggestion is a file that exists, so listing the names finds every candidate without downloading the rest.");
  let f_name = g_verify_suggest_namespace();
  let chapter_codes = await firebase_function_chapters_uploaded(f_name);
  for (let chapter_code of chapter_codes) {
    let suggestion = await g_verify_suggest_read(chapter_code);
    if (suggestion.text) {
      let r = {
        chapter: chapter_code,
        key: suggestion.key,
      };
      return r;
    }
  }
  return null;
}
