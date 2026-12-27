import { g_verify_suggest_path } from "./g_verify_suggest_path.mjs";
import { firebase_storage_delete_absent_ok } from "./firebase_storage_delete_absent_ok.mjs";
export async function g_verify_suggest_clear(chapter_code) {
  "$plain chapter_code";
  "Clears a chapter's pending suggestion once the loop has handled it. The file is removed, because on the bucket a waiting suggestion is a file that exists.";
  let destination = g_verify_suggest_path(chapter_code);
  await firebase_storage_delete_absent_ok(destination);
  return destination;
}
