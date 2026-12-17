import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { list_map } from "./list_map.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { g_arc_prompt_fit_lines } from "./g_arc_prompt_fit_lines.mjs";
import { property_path_get_2 } from "./property_path_get_2.mjs";
import { g_arc_line_address } from "./g_arc_line_address.mjs";
import { g_npc_nickname_index } from "./g_npc_nickname_index.mjs";
import { g_arc_written_person_assert } from "./g_arc_written_person_assert.mjs";
import { property_get } from "./property_get.mjs";
import { assert_json } from "./assert_json.mjs";
import { g_arc_feedback_person } from "./g_arc_feedback_person.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { g_arc_lines_addressed } from "./g_arc_lines_addressed.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
import { list_join_space } from "./list_join_space.mjs";
import { list_add } from "./list_add.mjs";
import { text_combine } from "./text_combine.mjs";
import { add_1 } from "./add_1.mjs";
import { list_join_newline } from "./list_join_newline.mjs";
import { list_size } from "./list_size.mjs";
import { equal } from "./equal.mjs";
export async function g_arc_revise_prompt(chapter_code, nickname) {
  "The whole of one written person laid out line by line with every standing note set against the line it faults, asking for those lines back and nothing else.";
  "$plain chapter_code";
  "$plain nickname";
  "THE PERSON IS NAMED, and the name is turned into their pool number here. A reviewer who has just read an arc is holding the name of whoever they read; the number they would have to hold instead is on nothing they were looking at.";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "IT ASKS FOR THE FAULTED LINES AND NOT A NEW PERSON, which is the whole reason it exists. Writing the person again from the top produces a stranger who shares nothing with the one already read - so every line has to be read again, and the reading is the expensive thing. Revised, the lines that were right are the same words they were, and a reader looks only at what changed.";
  "THE WHOLE ARC IS SHOWN AND ONLY SOME OF IT IS ASKED FOR. A line is written in a voice, and a voice is only visible in the lines around it; handed six faulted lines alone, a reviser writes them in its own register and the person comes apart. The cost of showing everything is tokens, which are cheap, against a person's reading, which is not.";
  "THE NOTE SAYS WHAT IS WRONG AND NEVER WHAT TO SAY, and the reviser picks the words. That is what makes reviewing cheap enough to keep doing: naming a defect takes one line and can be done by a machine, while writing the replacement takes the same care the original took. It also keeps the voice with whoever is holding the voice.";
  "THE GOAL IS QUOTED AND THE FREEDOM IS GIVEN. Told only to rewrite the faulted line and keep everything else, a reviser mending a passage that does not fit has one move left - make the person say the passage's own words back - and it took it, so people started reciting Scripture at the player. Shown the rules the line broke and allowed the whole turn, including a different passage, it can mend the fit by having the person say what they really would.";
  "EACH TURN'S PASSAGE IS SHOWN UNDER ITS LINE, because the fault is the pair and not the line. A reviser reading only what the person said cannot see what it is supposed to fit.";
  "THE TURN COUNT MUST NOT MOVE, and that is stated rather than hoped for. Every note is addressed by a turn number, so a reviser that splits one turn into two silently repoints every note filed after it - at a line nobody faulted, with nothing going red.";
  let wanted = await g_npc_nickname_index(nickname);
  let found = await g_arc_written_person_assert(chapter_code, wanted);
  let standing = await g_arc_feedback_person(chapter_code, wanted);
  let any_standing = list_empty_not_is(standing);
  assert_json(any_standing, {
    chapter_code,
    nickname,
    hint: "nothing is faulted against this person, so there is nothing to revise",
  });
  let lines = g_arc_lines_addressed(found);
  let said = [];
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  function passage_line(passage) {
    let reference = g_passage_reference(passage);
    let scripture = property_get(passage, "scripture");
    let combined = text_combine_multiple(["[", reference, "] ", scripture]);
    return combined;
  }
  let passage_lines = list_map(passages, passage_line);
  let numbered = g_arc_turns_numbered(found);
  list_add_multiple(said, [
    "Below is one person from a conversation game, written out line by line. Some lines have a note under them saying what is wrong with that line.",
    "",
    "THE GAME",
    "The player walks up to somebody, hears what they say, and answers with a passage of Scripture chosen from two: the right one and a wrong one. Each turn is what the person says before, the passage that answers it, and what the person says after.",
    "These passages are the only Scripture a turn may be answered from. Each line is one passage: in square brackets its name, then its text.",
  ]);
  list_add_multiple(said, passage_lines);
  list_add_multiple(said, [
    "",
    "THE GOAL",
    "The person was first written to these rules, word for word:",
  ]);
  let items = g_arc_prompt_fit_lines();
  list_add_multiple(said, items);
  list_add_multiple(said, [
    "",
    "WHAT YOU MAY CHANGE",
    "A note means its turn breaks the goal. Mend every turn that carries a note. In such a turn you may write again any of: what the person says before (6.before), the passage that answers it (6.reference - copy a name from inside the square brackets above, exactly), what the person says after (6.after), and, when the turn opens a conversation, the catch-up above it (6.catch_up).",
    "You are free to write anything that meets the goal. A small change is best when it is enough. But if a small change would make the person sound unnatural - reciting the passage back instead of talking like a real person - make a bigger change: have them say something else they would really say, or answer them with a different passage that plainly fits.",
    "Do not make the person recite the passage. Have them say the plain, everyday version of it. Not 'I am not self-controlled or disciplined' but 'I can't stop eating sweets, and I never finish my chores.' Not 'I do not want to be self-absorbed' but 'I don't want to think only about myself anymore.' The line must still point plainly at one passage. Naming the same thing the passage names is right - lazy, liars, eternal life, a rebuke, children who believe. Copying the passage's phrases, or its list of virtues, as if the person talked like Scripture, is reciting.",
    "A turn with no note is already right. Do not touch any of its lines.",
    "Keep the person's voice and story. The notes ask about the fit between a line and its passage, never about who this person is or how they talk.",
    "Do not add a turn and do not take one away. Every note is addressed by the number beside a line, so a line that moves takes every other note with it.",
    "Answer as a JSON object. Every key is the number and the field name joined by a full stop, exactly as they are written below - 6.before, 6.reference. Every value is the whole line written again. Give back every line that carries a note, even if you keep its words; give back the other lines of a noted turn only if you change them.",
    "",
  ]);
  let revising = 0;
  for (let line of lines) {
    let number = property_get(line, "number");
    let field = property_get(line, "field");
    let line_text = property_get(line, "text");
    let address = property_get(line, "address");
    let shown = list_join_space([address, line_text]);
    list_add(said, shown);
    let before_field = equal(field, "before");
    if (before_field) {
      for (let entry of numbered) {
        let left = property_get(entry, "number");
        let same_number = equal(left, number);
        if (same_number) {
          let reference = property_path_get_2(entry, "turn", "reference");
          let reference_address = g_arc_line_address(number, "reference");
          let item = list_join_space([reference_address, reference]);
          list_add(said, item);
        }
      }
    }
    let faulted = false;
    for (let note of standing) {
      let note_turn = property_get(note, "turn");
      let note_field = property_get(note, "field");
      let turn_same = equal(note_turn, number);
      if (turn_same) {
        let field_same = equal(note_field, field);
        if (field_same) {
          faulted = true;
          let wrong = property_get(note, "note");
          let marked = text_combine("    WRONG: ", wrong);
          list_add(said, marked);
        }
      }
    }
    if (faulted) {
      revising = add_1(revising);
    }
  }
  let text = list_join_newline(said);
  let r = {
    chapter_code,
    nickname,
    lines: list_size(lines),
    notes: list_size(standing),
    revising,
    text,
  };
  return r;
}
