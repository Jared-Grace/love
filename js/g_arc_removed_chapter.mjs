import { g_arc_removed_write_path } from "./g_arc_removed_write_path.mjs";
import { g_arc_store_arcs } from "./g_arc_store_arcs.mjs";
export async function g_arc_removed_chapter(chapter_code) {
  "Every arc taken out of one chapter, one entry per person, each holding the arc and the wrong passages picked for it. A chapter nobody was taken out of has none.";
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  let path = g_arc_removed_write_path(chapter_code);
  let arcs = await g_arc_store_arcs(path);
  return arcs;
}
