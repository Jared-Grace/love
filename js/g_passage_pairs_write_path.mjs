import { arguments_assert } from "./arguments_assert.mjs";
import { storage_function_path_json } from "./storage_function_path_json.mjs";
import { fn_name } from "./fn_name.mjs";
export function g_passage_pairs_write_path(chapter_code) {
  "Where how far apart every two passages of one chapter are is kept.";
  arguments_assert(arguments, 1);
  let path = storage_function_path_json(
    chapter_code,
    fn_name("g_passage_pairs_write_file"),
  );
  return path;
}
