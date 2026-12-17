import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { property_equals } from "./property_equals.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { not_equal } from "./not_equal.mjs";
import { g_arc_revise_allowed } from "./g_arc_revise_allowed.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { list_map } from "./list_map.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_npc_nickname_index } from "./g_npc_nickname_index.mjs";
import { g_arc_written_person_assert } from "./g_arc_written_person_assert.mjs";
import { g_arc_feedback_person_standing } from "./g_arc_feedback_person_standing.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_line_address } from "./g_arc_line_address.mjs";
import { list_includes_not } from "./list_includes_not.mjs";
import { list_add } from "./list_add.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { list_includes } from "./list_includes.mjs";
import { assert_json } from "./assert_json.mjs";
import { text_split } from "./text_split.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { g_arc_line_write } from "./g_arc_line_write.mjs";
import { g_arc_write } from "./g_arc_write.mjs";
import { g_arc_noted_write } from "./g_arc_noted_write.mjs";
import { g_arc_feedback_clear } from "./g_arc_feedback_clear.mjs";
import { list_size } from "./list_size.mjs";
export async function g_arc_revise_file(answer_path, chapter_code, nickname) {
  "$plain chapter_code";
  "$plain answer_path";
  "$plain nickname";
  "Take the revised lines drafted as their own file, put each one back at the address it was written for, save the person over the version that was faulted, and drop the notes that asked for it.";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "IT CLOSES THE LOOP AND IS THE ONLY REASON THE LOOP IS WORTH HAVING. A note that never becomes changed writing is a reader's time spent twice - once finding the fault and once, later, finding it again. The prompt turns notes into an ask, and this turns the answer back into the store; without it the two halves are a report nobody can act on.";
  "IT REFUSES A LINE NOBODY FAULTED. The ask says plainly not to touch a line with no note under it, and a reviser that rewrites one anyway has quietly undone a reading that already happened - the human read that line, passed it, and would never be told it had moved. Refusing is louder than dropping the extra line, because an extra line is also what a reviser answering the wrong person looks like.";
  "IT REFUSES A FAULTED LINE LEFT UNANSWERED, for the opposite reason. Half an answer installed and then cleared leaves the unwritten fault gone from the queue with the line still wrong in the store, and nothing afterwards says so. Both checks run before anything is written, so a refusal leaves the store exactly as it was.";
  "THE OUTGOING VERSION IS KEPT, and it is kept by the store rather than here - a revision is the case that comparison was built for, and the one reader who has to judge whether a rewrite helped wants the lines that moved and not the arc.";
  "THE NOTES GO LAST. Cleared first, a refusal further down would throw away the only record of what was wrong while leaving the writing unchanged, and a fault found by a person cannot be found again by running anything.";
  "WHAT WAS ASKED IS KEPT BEFORE THE NOTES ARE DROPPED, and it is the only thing standing between a reader and being told nothing. A line may be answered by writing it back word for word - the checks above ask that every faulted address is given, never that its wording differs - and that is a real answer, because a reviser who reads a note and judges the line right is answering it. But it leaves no trace: the note is gone from the queue and the arc that was replaced says the line did not move, so the reader who filed it comes back to a page that mentions neither. Kept here, the addresses that were asked about sit beside the arc that was replaced, and the two together say which asks a rewrite answered and which were answered by leaving the line alone.";
  "IT IS WRITTEN AFTER THE ARC AND BEFORE THE NOTES for the reason the notes go last. Written first it would claim a wave that a refusal further down never installed; written after the clearing it would be lost with the notes if anything threw between the two.";
  "THE PERSON IS NAMED, and the name is turned into their pool number here. This is the step that writes over an arc, so reaching the wrong person costs a whole reading rather than a wasted run - and a name nobody in the pool answers to throws, where a number one too high installs somebody else's answers over writing that was never faulted.";
  "A FAULTED TURN IS OPEN WHOLE, and nothing outside it is. A note says a line breaks a rule, and the mend that reads naturally is often not in that line alone: the line may fit better under another passage, or the afterward line may have to follow the new words. So every line of a turn that carries a note may be written again, and its passage may be swapped for another of the chapter's. Turns with no note stay shut, because they passed a reading and a change there would go unread.";
  "A SWAPPED PASSAGE IS NAMED IN WHAT COMES BACK, because the wrong choice picked for that turn - and for the turn after it, which may not show the turn before's answer - was picked against the old passage and has to be checked again.";
  let answer = await file_read_json(answer_path);
  let index = await g_npc_nickname_index(nickname);
  let found = await g_arc_written_person_assert(chapter_code, index);
  ("A NOTE PUT OFF TO THE SECOND PASS IS NEITHER ASKED FOR NOR REFUSED HERE. The two checks above are all or nothing on purpose, and that rule assumes every note against a person is meant to be answered now - which stopped being true once a reviewer could queue a fault for a later pass. Left in, one queued note made every unrelated revision of that person impossible until it was answered, which is the treadmill queueing exists to avoid; taken out here, the all-or-nothing stays exactly as strict over the notes that really are waiting on this pass.");
  let standing = await g_arc_feedback_person_standing(chapter_code, index);
  let faulted = [];
  for (let note of standing) {
    let turn = property_get(note, "turn");
    let field = property_get(note, "field");
    let address = g_arc_line_address(turn, field);
    let fresh = list_includes_not(faulted, address);
    if (fresh) {
      list_add(faulted, address);
    }
  }
  let allowed = g_arc_revise_allowed(found, faulted);
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let references = list_map(passages, g_passage_reference);
  let given = object_property_names(answer);
  let references_changed = [];
  for (let key of given) {
    let asked_for = list_includes(allowed, key);
    assert_json(asked_for, {
      key,
      hint: "that line is in no turn that carries a note, so it was not asked for and must not be rewritten",
    });
    let reference_key = text_ends_with(key, ".reference");
    if (reference_key) {
      let reference = property_get(answer, key);
      let in_chapter = list_includes(references, reference);
      assert_json(in_chapter, {
        key,
        reference,
        hint: "a turn may only be answered by a passage of this chapter, named exactly as it is written there",
      });
      let parts_reference = text_split(key, ".");
      let item = number_from_text(parts_reference[0]);
      for (let entry of g_arc_turns_numbered(found)) {
        let same_turn = property_equals(entry, "number", item);
        if (same_turn) {
          let reference_before = property_path_get_2(
            entry,
            "turn",
            "reference",
          );
          let swapped = not_equal(reference_before, reference);
          if (swapped) {
            list_add(references_changed, item);
          }
        }
      }
    }
  }
  for (let address of faulted) {
    let answered = list_includes(given, address);
    assert_json(answered, {
      address,
      hint: "that line carries a note and was not written again",
    });
  }
  for (let key of given) {
    let parts = text_split(key, ".");
    let number = number_from_text(parts[0]);
    let field = parts[1];
    let text = property_get(answer, key);
    g_arc_line_write(found, number, field, text);
  }
  let path = await g_arc_write(chapter_code, index, found);
  await g_arc_noted_write(chapter_code, index, faulted);
  let cleared = await g_arc_feedback_clear(chapter_code, index);
  let r = {
    path,
    chapter_code,
    index,
    revised: list_size(given),
    dropped: property_get(cleared, "dropped"),
    references_changed,
  };
  return r;
}
