import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_suggest_namespace } from "./g_verify_suggest_namespace.mjs";
import { firebase_function_chapters_uploaded } from "./firebase_function_chapters_uploaded.mjs";
import { g_verify_suggest_path } from "./g_verify_suggest_path.mjs";
import { g_verify_suggest_passage_path } from "./g_verify_suggest_passage_path.mjs";
import { g_verify_store_download } from "./g_verify_store_download.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
import { firebase_storage_delete_absent_ok } from "./firebase_storage_delete_absent_ok.mjs";
import { firebase_function_upload_path } from "./firebase_function_upload_path.mjs";
import { file_name_json } from "./file_name_json.mjs";
export async function g_verify_suggest_pending_all() {
  "Every suggestion the reviewer sent and the loop has not handled yet, in file order, each as its chapter and passage key.";
  "On the bucket a waiting suggestion is a file that exists, one per passage, and each file says its own chapter and key.";
  "A file with no chapter in it is the older one-per-chapter kind, which a page still holding the previous build can send: its name is the chapter, so it is moved to the passage's own file first, then counted like the rest.";
  arguments_assert(arguments, 0);
  let f_name = g_verify_suggest_namespace();
  let names = await firebase_function_chapters_uploaded(f_name);
  let pending = [];
  for (let name of names) {
    let file_name = file_name_json(name);
    let destination = firebase_function_upload_path(f_name, file_name);
    let suggestion = await g_verify_store_download(destination, {
      key: "",
      text: "",
    });
    if (not(suggestion.text)) {
      continue;
    }
    let chapter_code = suggestion.chapter_code;
    if (not(chapter_code)) {
      chapter_code = name;
      let moved = g_verify_suggest_passage_path(chapter_code, suggestion.key);
      await firebase_upload_object_compressed(moved, {
        chapter_code,
        key: suggestion.key,
        text: suggestion.text,
      });
      let destination2 = g_verify_suggest_path(chapter_code);
      await firebase_storage_delete_absent_ok(destination2);
    }
    pending.push({
      chapter: chapter_code,
      key: suggestion.key,
    });
  }
  return pending;
}
