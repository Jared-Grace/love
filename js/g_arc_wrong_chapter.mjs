import { g_arc_wrong_write_path } from "./g_arc_wrong_write_path.mjs";
import { g_arc_store_arcs } from "./g_arc_store_arcs.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export async function g_arc_wrong_chapter(chapter_code) {
  "Every hand-picked wrong passage in one chapter, one entry per person, each keyed by turn number. A chapter nobody has picked any for has none, rather than being an error.";
  arguments_assert(arguments, 1);
  let path = g_arc_wrong_write_path(chapter_code);
  let arcs = await g_arc_store_arcs(path);
  return arcs;
}
