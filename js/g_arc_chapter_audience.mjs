import { g_arc_chapter_audiences } from "./g_arc_chapter_audiences.mjs";
import { property_get_or } from "./property_get_or.mjs";
export function g_arc_chapter_audience(chapter_code) {
  "Who one chapter is written to: its stored judgement, or everyone when none is stored.";
  "$plain chapter_code";
  let audiences = g_arc_chapter_audiences();
  let r = property_get_or(audiences, chapter_code, "everyone");
  return r;
}
