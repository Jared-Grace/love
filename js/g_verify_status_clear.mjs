import { g_verify_status_path } from "./g_verify_status_path.mjs";
import { firebase_storage_delete_absent_ok } from "./firebase_storage_delete_absent_ok.mjs";
export async function g_verify_status_clear(chapter_code) {
  "Removes the mark rather than writing an idle one: a missing mark already reads as not busy, so the bucket holds a file only for a chapter being written right now.";
  let destination = g_verify_status_path(chapter_code);
  await firebase_storage_delete_absent_ok(destination);
}
