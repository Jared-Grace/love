import { arguments_assert } from "./arguments_assert.mjs";
import { storage_function_folder_path } from "./storage_function_folder_path.mjs";
import { g_verify_suggest_set } from "./g_verify_suggest_set.mjs";
import { folder_exists } from "./folder_exists.mjs";
import { folder_read_files } from "./folder_read_files.mjs";
import { g_verify_suggest_read } from "./g_verify_suggest_read.mjs";
import { not } from "./not.mjs";
export async function g_verify_suggest_pending_first() {
  "The first chapter, in file order, holding a suggestion the reviewer sent and the loop has not handled yet, as the chapter and the passage key; null when none is waiting.";
  "EVERY CHAPTER IS ASKED, not only the ones being written. A reviewer approves older chapters too, and a suggestion sent there was never seen, because the loop only looked at the chapters it was writing.";
  arguments_assert(arguments, 0);
  let folder = storage_function_folder_path(g_verify_suggest_set.name);
  let exists = await folder_exists(folder);
  if (not(exists)) {
    return null;
  }
  let files = await folder_read_files(folder);
  for (let file of files) {
    let chapter_code = file.replace(".json", "");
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
