import { g_arc_passage_audiences } from "./g_arc_passage_audiences.mjs";
import { g_arc_passages_speaker_missing_chapter } from "./g_arc_passages_speaker_missing_chapter.mjs";
export async function g_arc_passages_speaker_missing_report() {
  "Every judged chapter beside its passages that still have no written person they speak to. An empty list is a chapter fully covered.";
  let audiences = g_arc_passage_audiences();
  let report = {};
  for (let chapter_code in audiences) {
    let missing = await g_arc_passages_speaker_missing_chapter(chapter_code);
    report[chapter_code] = missing;
  }
  return report;
}
