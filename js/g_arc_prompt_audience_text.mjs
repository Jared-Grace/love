import { g_arc_chapter_audience } from "./g_arc_chapter_audience.mjs";
import { g_arc_chapter_audience_text } from "./g_arc_chapter_audience_text.mjs";
import { g_arc_passages_judged } from "./g_arc_passages_judged.mjs";
import { g_arc_passages_audience_text } from "./g_arc_passages_audience_text.mjs";
import { g_profile_audience_is } from "./g_profile_audience_is.mjs";
import { text_empty_not_is } from "./text_empty_not_is.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_join } from "./list_join.mjs";
export async function g_arc_prompt_audience_text(chapter, profile) {
  "Everything one convert's arc prompt says about who the chapter and its passages speak to - empty when there is nothing narrower than everyone to say.";
  "$plain chapter";
  "THE CHAPTER'S OWN SECTION IS SAID ONLY TO SOMEBODY IN ITS GROUP. A woman written into a leader chapter for the command it gives to women is not becoming an elder, and that section would tell the writer she is.";
  let audience = g_arc_chapter_audience(chapter);
  let chapter_text = "";
  let fits = g_profile_audience_is(profile, audience);
  if (fits) {
    chapter_text = g_arc_chapter_audience_text(audience);
  }
  let judged = await g_arc_passages_judged(chapter);
  let passages_text = g_arc_passages_audience_text(judged, profile);
  let said = list_filter([chapter_text, passages_text], text_empty_not_is);
  let r = list_join(said, "\n\n");
  return r;
}
