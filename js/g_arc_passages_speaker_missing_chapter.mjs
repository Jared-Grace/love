import { g_arc_passages_judged } from "./g_arc_passages_judged.mjs";
import { g_arc_passages_speaker_missing } from "./g_arc_passages_speaker_missing.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { g_npc_cast_dealt } from "./g_npc_cast_dealt.mjs";
export async function g_arc_passages_speaker_missing_chapter(chapter_code) {
  "Which passages of one chapter still have no written person they speak to - none for a chapter nobody has judged.";
  "$plain chapter_code";
  let judged = await g_arc_passages_judged(chapter_code);
  let written = await g_arc_written_chapter(chapter_code);
  let cast = await g_npc_cast_dealt();
  let r = g_arc_passages_speaker_missing(judged, written, cast);
  return r;
}
