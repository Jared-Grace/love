import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_chapters_available_browser } from "./g_verify_chapters_available_browser.mjs";
import { property_get } from "./property_get.mjs";
import { firebase_function_chapters_uploaded } from "./firebase_function_chapters_uploaded.mjs";
import { g_verify_approval_namespace } from "./g_verify_approval_namespace.mjs";
import { g_sermon_generate_upload_namespace } from "./g_sermon_generate_upload_namespace.mjs";
import { list_includes } from "./list_includes.mjs";
import { g_verify_chapter_next_browser } from "./g_verify_chapter_next_browser.mjs";
import { g_verify_done_generic } from "./g_verify_done_generic.mjs";
export async function g_verify_done_browser() {
  "Which chapters and books the sermon review has finished, asked by a page reading the bucket. Whether a chapter has passages is answered from one listing of the generated chapters, so walking a book costs no download per chapter.";
  arguments_assert(arguments, 0);
  let available = await g_verify_chapters_available_browser();
  let codes = property_get(available, "chapters");
  let f_name = g_verify_approval_namespace();
  let approved_listed = await firebase_function_chapters_uploaded(f_name);
  let f_name2 = g_sermon_generate_upload_namespace();
  let generated = await firebase_function_chapters_uploaded(f_name2);
  async function chapter_exists(code) {
    let r0 = list_includes(generated, code);
    return r0;
  }
  let r = await g_verify_done_generic(
    codes,
    approved_listed,
    g_verify_chapter_next_browser,
    chapter_exists,
  );
  return r;
}
