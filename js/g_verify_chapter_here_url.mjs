import { arguments_assert } from "./arguments_assert.mjs";
import { location_pathname } from "./location_pathname.mjs";
import { g_verify_chapter_url } from "./g_verify_chapter_url.mjs";
import { html_hash_get } from "./html_hash_get.mjs";
export function g_verify_chapter_here_url(chapter_code) {
  arguments_assert(arguments, 1);
  ("The address of another chapter on the page already open. The part after the hash is carried over, because on the sandbox app it names which preview is showing - dropped, the next chapter opens the list of previews instead of the review. On a page with no hash it adds nothing.");
  let base = location_pathname();
  let url = g_verify_chapter_url(base, chapter_code);
  let hash = html_hash_get();
  let r = url + hash;
  return r;
}
