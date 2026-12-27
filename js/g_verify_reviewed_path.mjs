import { g_verify_reviewed_namespace } from "./g_verify_reviewed_namespace.mjs";
import { firebase_chapter_upload_path } from "./firebase_chapter_upload_path.mjs";
export function g_verify_reviewed_path(chapter_code) {
  "$plain chapter_code";
  let folder = g_verify_reviewed_namespace();
  let destination = firebase_chapter_upload_path(folder, chapter_code);
  return destination;
}
