import { arguments_assert } from "./arguments_assert.mjs";
import { g_arc_wrong_write_path } from "./g_arc_wrong_write_path.mjs";
import { file_exists } from "./file_exists.mjs";
import { not } from "./not.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { property_get } from "./property_get.mjs";
export async function g_arc_wrong_chapter(chapter_code) {
  "Every hand-picked wrong passage in one chapter, one entry per person, each keyed by turn number. A chapter nobody has picked any for has none, rather than being an error.";
  arguments_assert(arguments, 1);
  let path = g_arc_wrong_write_path(chapter_code);
  let exists = await file_exists(path);
  let none = not(exists);
  if (none) {
    let empty = [];
    return empty;
  }
  let chapter = await file_read_json(path);
  let arcs = property_get(chapter, "arcs");
  return arcs;
}
