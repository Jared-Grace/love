import { g_verify_suggest_history_read } from "./g_verify_suggest_history_read.mjs";
import { g_verify_suggest_history_path } from "./g_verify_suggest_history_path.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
("Append a submitted suggestion to a per-chapter history list, so the reviewer can");
("look back at any past suggestion for a passage. One growing list per chapter, in");
("submission order: a list of { verse, text }.");
export async function g_verify_suggest_history_append(
  chapter_code,
  verse,
  text,
) {
  let list = await g_verify_suggest_history_read(chapter_code);
  list.push({
    verse,
    text,
  });
  let destination = g_verify_suggest_history_path(chapter_code);
  await firebase_upload_object_compressed(destination, list);
  return destination;
}
