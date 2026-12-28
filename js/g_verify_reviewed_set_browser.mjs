import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_reviewed_path } from "./g_verify_reviewed_path.mjs";
import { firebase_upload_object_compressed_browser } from "./firebase_upload_object_compressed_browser.mjs";
export async function g_verify_reviewed_set_browser(chapter_code, verse, note) {
  "$plain chapter_code";
  "The reviewed badge, written from a page as whoever signed in - used to clear it when a new suggestion goes up.";
  arguments_assert(arguments, 3);
  let destination = g_verify_reviewed_path(chapter_code);
  await firebase_upload_object_compressed_browser(destination, {
    verse,
    note,
  });
  return destination;
}
