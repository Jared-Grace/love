import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_approval_add_generic } from "./g_verify_approval_add_generic.mjs";
import { g_sermon_generate_chapter_passages_download } from "./g_sermon_generate_chapter_passages_download.mjs";
import { firebase_upload_object_compressed_browser } from "./firebase_upload_object_compressed_browser.mjs";
export async function g_verify_approval_add_browser(chapter_code, verse) {
  "Marks one passage reviewed, from a page, as whoever signed in.";
  arguments_assert(arguments, 2);
  let r = await g_verify_approval_add_generic(
    chapter_code,
    verse,
    g_sermon_generate_chapter_passages_download,
    firebase_upload_object_compressed_browser,
  );
  return r;
}
