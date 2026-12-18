import { g_arc_passages_speaker_missing_chapter } from "./g_arc_passages_speaker_missing_chapter.mjs";
import { g_arc_passages_speaker_skipped } from "./g_arc_passages_speaker_skipped.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { g_arc_chapter_audience } from "./g_arc_chapter_audience.mjs";
import { g_arc_audience_skipped } from "./g_arc_audience_skipped.mjs";
import { g_profiles_balance_next_skip } from "./g_profiles_balance_next_skip.mjs";
import { g_arc_written_indexes } from "./g_arc_written_indexes.mjs";
import { g_npc_cast_dealt } from "./g_npc_cast_dealt.mjs";
export async function g_arc_person_next(chapter_code) {
  "Which person to write next for one chapter: the one whose profile leaves the arcs written so far closest to the spread the cast is supposed to have.";
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "THE DEAL IS BALANCED OVER ALL OF IT AND THE WRITING WILL STOP PART WAY, and that gap is the whole reason for this. The dealer weights every card against who the cast is still short of, so all two hundred and twenty-nine come out on target - but nobody is going to write all of them, and the first handful in pool order are whoever the deck happened to hand out first. Measured on this repo the first seven dealt are all married women and no man appears before the eighth, so a chapter written in pool order and stopped at seven is a chapter with no men in it.";
  "SO IT PICKS BY WHAT IS MISSING RATHER THAN BY WHAT COMES NEXT. Each unwritten person is scored as though they were written, and the one that leaves the written set nearest the target wins. That is not a rule about gender - gender is one of seven axes, weighed against age and marriage and servitude and the rest, none of which anybody has to remember.";
  "IT IS NOT A PROMISE THAT ANY ONE AXIS IS BALANCED AT ANY ONE MOMENT. All seven are added up into a single number, so an axis whose target is split several ways can outvote gender's two, and on a handful of people written it regularly does. What the picker is short of overall decides, and a chapter reading oddly on one axis part way through is the metric working rather than failing.";
  "IT IS A SUGGESTION AND NOT A GATE. Nothing stops a person being written out of turn, and a chapter that wants a particular somebody next should have them; this answers the question of who to write when there is no reason to prefer anyone, which is nearly always.";
  "IT IS THE SAME ANSWER EVERY TIME for the same chapter and the same store, because the deal is seeded and ties go to the lower number. Two people asking what to write next have to be told the same thing or they write the same person twice under two different arcs.";
  "NOBODY LEFT ANSWERS NOTHING AT ALL. A chapter that has every dealt person written is finished rather than broken, and a refusal here would make the caller that walks a chapter to its end handle an error for the ordinary way of arriving.";
  "THE CHOOSING IS NOT DONE HERE. All this does is find the two lists and hand them over, because a function that reads a store cannot be shown a made-up store to answer about - and the thing worth checking is the choice.";
  let written = await g_arc_written_indexes(chapter_code);
  let cast = await g_npc_cast_dealt();
  ("A CHAPTER WRITTEN TO ONE GROUP IS PICKED FROM THAT GROUP. Titus 1 was written in pool order to a teenage wife and a quick-tempered mother, and every passage about what an elder must be then had to be bent to answer somebody it was never written to.");
  let audience = g_arc_chapter_audience(chapter_code);
  let skipped = g_arc_audience_skipped(cast, written, audience);
  ("A PASSAGE WITH NO SPEAKER OF ITS OWN COMES FIRST, ahead of who the chapter is mostly for. The goal is every verse covered by somebody it speaks to, so a command to women in a chapter about elders asks for a woman; once every passage has its speaker the chapter's own group decides again.");
  let missing = await g_arc_passages_speaker_missing_chapter(chapter_code);
  let steered = g_arc_passages_speaker_skipped(cast, written, missing);
  if (null_not_is(steered)) {
    skipped = steered;
  }
  let r = g_profiles_balance_next_skip(cast, written, skipped);
  return r;
}
