import { g_verify_suggest_path } from "./g_verify_suggest_path.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
export async function g_verify_suggest_set(chapter_code, key, text) {
  "The reviewer's \"Suggest an edit\" box lands here. One pending suggestion per chapter: { key, text }, where key is the passage and text is the edited lines, one per line. The sermon loop reads it, judges it, then clears it.";
  "On the bucket, a waiting suggestion is a file that exists, so the loop finds every waiting one by listing names alone.";
  let destination = g_verify_suggest_path(chapter_code);
  await firebase_upload_object_compressed(destination, {
    key,
    text,
  });
  return destination;
}
