import { arguments_assert } from "./arguments_assert.mjs";
import { storage_function_path_json } from "./storage_function_path_json.mjs";
import { fn_name } from "./fn_name.mjs";
export function g_arc_wrong_write_path(chapter_code) {
  "Where one chapter's hand-picked wrong passages are kept.";
  "THEY ARE KEPT BESIDE THE ARCS AND NEVER INSIDE THEM. An arc goes through notes, revisions and approval, and the review page marks every line that moved; a wrong passage written into the arc would mark every turn of every approved arc as moved, and every rewrite of the arc would carry its wrong passages along with it.";
  arguments_assert(arguments, 1);
  let path = storage_function_path_json(
    chapter_code,
    fn_name("g_arc_wrong_write"),
  );
  return path;
}
