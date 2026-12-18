import { fn_name } from "./fn_name.mjs";
import { storage_function_path_json } from "./storage_function_path_json.mjs";
export function g_arc_removed_write_path(chapter_code) {
  "Where one chapter's taken-out arcs are kept, each with the wrong passages that had been picked for it, so that a removal can be undone.";
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  let path = storage_function_path_json(
    chapter_code,
    fn_name("g_arc_person_removed_write"),
  );
  return path;
}
