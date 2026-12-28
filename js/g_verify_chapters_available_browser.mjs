import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_function_chapters_uploaded } from "./firebase_function_chapters_uploaded.mjs";
import { g_sermon_write_upload_namespace } from "./g_sermon_write_upload_namespace.mjs";
export async function g_verify_chapters_available_browser() {
  "Which chapters of the sermon have written lines, read off the bucket's listing - the page's twin of reading this machine's folder. Every save sends its chapter up, so the two name the same chapters.";
  arguments_assert(arguments, 0);
  let codes = await firebase_function_chapters_uploaded(
    g_sermon_write_upload_namespace(),
  );
  let chapters = codes.sort();
  let r = {
    chapters,
  };
  return r;
}
