import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_suggest_namespace } from "./g_verify_suggest_namespace.mjs";
import { firebase_chapter_upload_path } from "./firebase_chapter_upload_path.mjs";
export function g_verify_suggest_passage_path(chapter_code, key) {
  "$plain chapter_code";
  "Where one passage's pending suggestion sits on the shared bucket: one file per passage, not per chapter, so a second suggestion sent before the loop handles the first lands beside it instead of over it.";
  "The file holds its own chapter and key, so whoever lists the folder reads them from the file rather than parsing them back out of its name.";
  arguments_assert(arguments, 2);
  let folder = g_verify_suggest_namespace();
  let name = chapter_code + "_" + key;
  let destination = firebase_chapter_upload_path(folder, name);
  return destination;
}
