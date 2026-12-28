import { g_verify_suggest_passage_path } from "./g_verify_suggest_passage_path.mjs";
import { firebase_storage_delete_absent_ok } from "./firebase_storage_delete_absent_ok.mjs";
export async function g_verify_suggest_clear(chapter_code, key) {
  "$plain chapter_code";
  "Clears one passage's pending suggestion once the loop has handled it. The file is removed, because on the bucket a waiting suggestion is a file that exists. Only that passage's file goes, so another suggestion still waiting in the same chapter stays.";
  let destination = g_verify_suggest_passage_path(chapter_code, key);
  await firebase_storage_delete_absent_ok(destination);
  return destination;
}
