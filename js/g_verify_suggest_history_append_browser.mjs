import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_suggest_history_read } from "./g_verify_suggest_history_read.mjs";
import { g_verify_suggest_history_path } from "./g_verify_suggest_history_path.mjs";
import { firebase_upload_object_compressed_browser } from "./firebase_upload_object_compressed_browser.mjs";
export async function g_verify_suggest_history_append_browser(
  chapter_code,
  verse,
  text,
) {
  "Adds a suggestion to the chapter's history, from a page as whoever signed in.";
  arguments_assert(arguments, 3);
  let list = await g_verify_suggest_history_read(chapter_code);
  list.push({
    verse,
    text,
  });
  let destination = g_verify_suggest_history_path(chapter_code);
  await firebase_upload_object_compressed_browser(destination, list);
  return destination;
}
