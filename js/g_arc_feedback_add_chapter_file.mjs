import { json_equal } from "./json_equal.mjs";
import { list_any } from "./list_any.mjs";
import { list_get } from "./list_get.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { text_includes } from "./text_includes.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { g_arc_feedback_chapter } from "./g_arc_feedback_chapter.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { g_arc_chapter_person_or_null } from "./g_arc_chapter_person_or_null.mjs";
import { equal } from "./equal.mjs";
import { list_add } from "./list_add.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { list_size } from "./list_size.mjs";
import { property_get } from "./property_get.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { assert_json } from "./assert_json.mjs";
import { g_arc_feedback_notes_write } from "./g_arc_feedback_notes_write.mjs";
export async function g_arc_feedback_add_chapter_file(chapter_code, file_path) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "$path file_path";
  "the file is a draft of notes a person or a model wrote after reading a chapter: an object keyed by the number a person is filed under, each holding an object keyed by turn number whose value is the note on that turn's before line. It is read as data and nothing in it runs.";
  "Put a whole chapter's notes against the lines people say before the player answers, from one drafted file, keeping every note already standing.";
  "IT EXISTS BECAUSE ONE READING FAULTS MANY LINES. Filing them one command at a time is a loop of the same command, and a loop has no single message to commit under; one file is one reading and one write.";
  "ONLY THE BEFORE LINE, because that is the line a passage answers. A reading that asks whether the answer is plain faults what the person said, and the reviser rewords that line to fit the passage - the passage stays, so the wrong choices already picked against it stay right.";
  "ALL OR NOTHING. A person nobody is filed under, or a turn their arc does not reach, is gathered with every other refusal and nothing is written, so a draft is never half filed.";
  "A CATCH-UP THAT REPEATS A NOTED LINE IS NOTED TOO. The first turn of a conversation is often said twice, once in the catch-up and once as the line itself, and the reviser may rewrite only what carries a note - so without this the line changes and its catch-up keeps the old words.";
  "A NOTE ALREADY STANDING IS NOT FILED AGAIN, so the same draft can be run twice and the second run adds only what the first did not.";
  "THE NOTES ARE MARKED AS A READER'S AND NOT A CHECK'S. A check's notes come back exactly when it runs again, so they are safe to throw away; a reading by a model does not come back the same, so it is kept like a person's.";
  arguments_assert(arguments, 2);
  let drafted = await file_read_json(file_path);
  let arcs = await g_arc_written_chapter(chapter_code);
  let notes = await g_arc_feedback_chapter(chapter_code);
  let refused = [];
  let added = 0;
  function note_add(index, turn, field, note) {
    let wanted = {
      index,
      turn,
      field,
      note,
      checked: false,
    };
    function same(standing) {
      let eq = json_equal(standing, wanted);
      return eq;
    }
    let standing_already = list_any(notes, same);
    if (standing_already) {
      return;
    }
    list_add(notes, wanted);
    added = added + 1;
  }
  for (let index_text of object_property_names(drafted)) {
    let index = number_from_text(index_text);
    let arc = g_arc_chapter_person_or_null(arcs, index);
    if (equal(arc, null)) {
      list_add(refused, {
        index,
        error: "nobody is filed under this number in the chapter",
      });
      continue;
    }
    let list = g_arc_turns_numbered(arc);
    let turns_count = list_size(list);
    let turns = property_get(drafted, index_text);
    for (let number_text of object_property_names(turns)) {
      let turn = number_from_text(number_text);
      let reached =
        greater_than_equal(turn, 1) && less_than_equal(turn, turns_count);
      if (not(reached)) {
        list_add(refused, {
          index,
          turn,
          error: "this person's arc has no turn of that number",
        });
        continue;
      }
      let note = property_get(turns, number_text);
      note_add(index, turn, "before", note);
      let index2 = subtract(turn, 1);
      let entry = list_get(list, index2);
      let opening = property_get(entry, "conversation_first");
      if (opening) {
        let before = property_path_get_2(entry, "turn", "before");
        let catch_up = property_path_get_2(entry, "conversation", "catch_up");
        let repeats = text_includes(catch_up, before);
        if (repeats) {
          note_add(
            index,
            turn,
            "catch_up",
            "This catch-up repeats the before line beneath it, which is being written again. Write it again so it still repeats that line.",
          );
        }
      }
    }
  }
  let passed = list_empty_is(refused);
  assert_json(passed, {
    chapter_code,
    refused,
    hint: "no note was written; fix the refused ones in the file and run it again",
  });
  let path = await g_arc_feedback_notes_write(chapter_code, notes);
  let r = {
    path,
    added,
  };
  return r;
}
