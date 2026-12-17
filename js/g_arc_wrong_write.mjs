import { arguments_assert } from "./arguments_assert.mjs";
import { g_arc_written_person_nicknamed_assert } from "./g_arc_written_person_nicknamed_assert.mjs";
import { property_get } from "./property_get.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { list_find_property } from "./list_find_property.mjs";
import { g_arc_answer_passage } from "./g_arc_answer_passage.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { not_equal } from "./not_equal.mjs";
import { assert_json } from "./assert_json.mjs";
import { g_arc_wrong_chapter } from "./g_arc_wrong_chapter.mjs";
import { g_arc_chapter_person_or_null } from "./g_arc_chapter_person_or_null.mjs";
import { equal } from "./equal.mjs";
import { g_arc_wrong_write_path } from "./g_arc_wrong_write_path.mjs";
import { g_arc_person_replaced_write } from "./g_arc_person_replaced_write.mjs";
export async function g_arc_wrong_write(
  chapter_code,
  nickname,
  turn_number,
  reference,
) {
  "Keep one hand-picked wrong passage for one turn of one person's arc: the passage the player is shown beside the right one, chosen so nobody could argue it answers what the person said.";
  "IT IS PICKED BY HAND AND NEVER WORKED OUT. A wrong passage chosen by counting shared words cannot prove it does not also answer the person, and a gospel app marking a right answer wrong costs a beginner's trust; so somebody chooses it, and this keeps the choice.";
  "IT MUST BE A PASSAGE OF THE SAME CHAPTER. An arc works through one chapter, so a passage from another book would give itself away by where it is from before anybody read it; matching against the chapter's own passages is what refuses anything else.";
  "WHAT THE TURN SAID WHEN THE PICK WAS MADE IS KEPT WITH IT. A turn rewritten afterwards may have moved onto the very point the wrong passage makes, so the review page compares the two and asks for the pick to be looked at again.";
  arguments_assert(arguments, 4);
  let found = await g_arc_written_person_nicknamed_assert(
    chapter_code,
    nickname,
    "pick a wrong passage for",
  );
  let index = property_get(found, "index");
  let arc = property_get(found, "arc");
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let numbered = g_arc_turns_numbered(arc);
  let number = number_from_text(turn_number);
  let entry = list_find_property(numbered, "number", number);
  let turn = property_get(entry, "turn");
  let before = property_get(turn, "before");
  let answer_written = property_get(turn, "reference");
  let answer_passage = g_arc_answer_passage(passages, answer_written);
  let answer = g_passage_reference(answer_passage);
  let wrong_passage = g_arc_answer_passage(passages, reference);
  let wrong = g_passage_reference(wrong_passage);
  let different = not_equal(wrong, answer);
  assert_json(different, {
    chapter_code,
    nickname,
    turn_number,
    reference,
    hint: "the wrong passage is the one the turn is answered by, so the player would be shown the right answer twice",
  });
  let chapter = await g_arc_wrong_chapter(chapter_code);
  let picked = g_arc_chapter_person_or_null(chapter, index);
  let first = equal(picked, null);
  if (first) {
    picked = {};
  }
  let key = String(number);
  picked[key] = {
    reference: wrong,
    answer,
    before,
  };
  let path = g_arc_wrong_write_path(chapter_code);
  let written = await g_arc_person_replaced_write(
    path,
    chapter,
    chapter_code,
    index,
    picked,
  );
  return written;
}
