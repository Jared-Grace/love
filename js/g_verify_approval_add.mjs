import { g_verify_approval_path } from "./g_verify_approval_path.mjs";
import { firebase_upload_object_compressed } from "./firebase_upload_object_compressed.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_approval_read } from "./g_verify_approval_read.mjs";
import { g_sermon_generate_chapter_passages_get } from "./g_sermon_generate_chapter_passages_get.mjs";
import { list_map } from "./list_map.mjs";
import { g_sermon_passage_verses_key } from "./g_sermon_passage_verses_key.mjs";
import { list_copy } from "./list_copy.mjs";
import { g_verify_approved_keys_from } from "./g_verify_approved_keys_from.mjs";
import { list_add_if_not_includes } from "./list_add_if_not_includes.mjs";
export async function g_verify_approval_add(chapter_code, verse) {
  "Marks one passage of a chapter as reviewed by the human. Passages may now be written ahead of review and approved in any order, so the chapter keeps the list of every passage approved, and this adds one to it.";
  "The last passage approved is still written beside the list under its old name, so anything that reads only that one key keeps reading what it always did.";
  arguments_assert(arguments, 2);
  let approval = await g_verify_approval_read(chapter_code);
  let list = await g_sermon_generate_chapter_passages_get(chapter_code);
  let ordered = list_map(list, g_sermon_passage_verses_key);
  let original = g_verify_approved_keys_from(approval, ordered);
  let approved_keys = list_copy(original);
  list_add_if_not_includes(approved_keys, verse);
  let destination = g_verify_approval_path(chapter_code);
  await firebase_upload_object_compressed(destination, {
    approved: verse,
    approved_keys,
  });
  return destination;
}
