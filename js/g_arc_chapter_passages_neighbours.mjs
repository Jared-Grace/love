import { g_arc_chapter_codes_neighbours } from "./g_arc_chapter_codes_neighbours.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
export async function g_arc_chapter_passages_neighbours(chapter_code) {
  "Every passage one person's arc may cite: its own chapter's and the chapter on either side's, in order.";
  "$plain chapter_code";
  let codes = await g_arc_chapter_codes_neighbours(chapter_code);
  let gathered = [];
  for (let code of codes) {
    let its = await g_sermon_chapter_passages_chaptered(code);
    list_add_multiple(gathered, its);
  }
  return gathered;
}
