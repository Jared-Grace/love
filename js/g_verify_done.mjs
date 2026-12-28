import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_chapters_available } from "./g_verify_chapters_available.mjs";
import { property_get } from "./property_get.mjs";
import { g_verify_chapter_next } from "./g_verify_chapter_next.mjs";
import { g_sermon_generate_chapter_exists } from "./g_sermon_generate_chapter_exists.mjs";
import { firebase_function_chapters_uploaded } from "./firebase_function_chapters_uploaded.mjs";
import { g_verify_approval_namespace } from "./g_verify_approval_namespace.mjs";
import { g_verify_done_generic } from "./g_verify_done_generic.mjs";
export async function g_verify_done() {
  arguments_assert(arguments, 0);
  ("Which chapters and which books the sermon review has finished, read off the written chapters on this machine.");
  let available = await g_verify_chapters_available();
  let codes = property_get(available, "chapters");
  let f_name = g_verify_approval_namespace();
  let approved_listed = await firebase_function_chapters_uploaded(f_name);
  let r = await g_verify_done_generic(
    codes,
    approved_listed,
    g_verify_chapter_next,
    g_sermon_generate_chapter_exists,
  );
  return r;
}
