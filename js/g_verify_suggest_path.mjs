import { g_verify_suggest_namespace } from "./g_verify_suggest_namespace.mjs";
import { firebase_chapter_upload_path } from "./firebase_chapter_upload_path.mjs";
export function g_verify_suggest_path(chapter_code) {
  "$plain chapter_code";
  "Where a chapter's pending suggestion sits on the shared bucket. The file is there only while a suggestion waits: the sermon loop deletes it once handled, so the folder's list of names is the list of chapters waiting.";
  let folder = g_verify_suggest_namespace();
  let destination = firebase_chapter_upload_path(folder, chapter_code);
  return destination;
}
