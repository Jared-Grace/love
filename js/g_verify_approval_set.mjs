import { g_verify_approval_path } from "./g_verify_approval_path.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
export async function g_verify_approval_set(chapter_code, verse) {
  let destination = g_verify_approval_path(chapter_code);
  await firebase_upload_object_compressed(destination, {
    approved: verse,
  });
  return destination;
}
