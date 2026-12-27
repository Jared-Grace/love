import { g_verify_reviewed_path } from "./g_verify_reviewed_path.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
("The sermon loop calls this after it handles a reviewer suggestion. It records");
("which verse was reviewed plus a short human-facing note, so g_verify can show a");
("badge that Claude saw and handled the suggestion, closing the loop without chat.");
export async function g_verify_reviewed_set(chapter_code, verse, note) {
  "$plain chapter_code";
  let destination = g_verify_reviewed_path(chapter_code);
  await firebase_upload_object_compressed(destination, {
    verse,
    note,
  });
  return destination;
}
