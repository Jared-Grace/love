import { arguments_assert } from "./arguments_assert.mjs";
import { g_sermon_generate_chapter_passages_get } from "./g_sermon_generate_chapter_passages_get.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
import { g_verify_approval_add_generic } from "./g_verify_approval_add_generic.mjs";
export async function g_verify_approval_add(chapter_code, verse) {
  "Marks one passage of a chapter as reviewed by the human, from this machine.";
  arguments_assert(arguments, 2);
  let r = await g_verify_approval_add_generic(
    chapter_code,
    verse,
    g_sermon_generate_chapter_passages_get,
    firebase_upload_object_compressed,
  );
  return r;
}
