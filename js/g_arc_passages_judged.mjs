import { equal } from "./equal.mjs";
import { g_arc_passage_audiences } from "./g_arc_passage_audiences.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { property_get } from "./property_get.mjs";
import { property_list_join_comma } from "./property_list_join_comma.mjs";
import { list_add } from "./list_add.mjs";
import { list_includes } from "./list_includes.mjs";
import { assert_json } from "./assert_json.mjs";
export async function g_arc_passages_judged(chapter_code) {
  "Every passage of one chapter beside the group it speaks to, or an empty list for a chapter nobody has judged.";
  "$plain chapter_code";
  "A JUDGEMENT THAT NAMES NO PASSAGE THROWS. It is keyed by verse numbers somebody typed, and one that matched nothing would leave its passage reading as everyone with nothing going red.";
  let audiences = g_arc_passage_audiences();
  let marks = property_get_or(audiences, chapter_code, null);
  let judged = [];
  if (equal(marks, null)) {
    return judged;
  }
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let found = [];
  for (let passage of passages) {
    let verses = property_list_join_comma(passage, "verse_numbers");
    list_add(found, verses);
    let reference = g_passage_reference(passage);
    let audience = property_get_or(marks, verses, "everyone");
    list_add(judged, {
      reference,
      audience,
    });
  }
  for (let verses in marks) {
    let known = list_includes(found, verses);
    assert_json(known, {
      chapter_code,
      verses,
      audience: property_get(marks, verses),
      hint: "a stored judgement must name a passage the chapter is divided into",
    });
  }
  return judged;
}
