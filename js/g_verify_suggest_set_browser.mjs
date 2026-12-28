import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_suggest_path } from "./g_verify_suggest_path.mjs";
import { firebase_upload_object_compressed_browser } from "./firebase_upload_object_compressed_browser.mjs";
export async function g_verify_suggest_set_browser(chapter_code, key, text) {
  "The reviewer's suggested edit, sent up from a page as whoever signed in - the same file the sermon loop lists and reads.";
  arguments_assert(arguments, 3);
  let destination = g_verify_suggest_path(chapter_code);
  await firebase_upload_object_compressed_browser(destination, {
    key,
    text,
  });
  return destination;
}
