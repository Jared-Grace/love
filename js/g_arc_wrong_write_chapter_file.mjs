import { arguments_assert } from "./arguments_assert.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { g_arc_wrong_chapter } from "./g_arc_wrong_chapter.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { g_arc_chapter_person_or_null } from "./g_arc_chapter_person_or_null.mjs";
import { list_add } from "./list_add.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_wrong_pick } from "./g_arc_wrong_pick.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { assert_json } from "./assert_json.mjs";
import { g_arc_wrong_write_path } from "./g_arc_wrong_write_path.mjs";
import { g_arc_person_replaced_write } from "./g_arc_person_replaced_write.mjs";
import { list_size } from "./list_size.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { equal } from "./equal.mjs";
export async function g_arc_wrong_write_chapter_file(chapter_code, file_path) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "$path file_path";
  "the file is a draft of picks a person or a model wrote: an object keyed by the number a person is filed under, each holding an object keyed by turn number whose value is the wrong passage's citation. It is read as data and nothing in it runs.";
  "Keep a whole chapter's hand-picked wrong passages in one go, from a drafted file, checking every pick against the rules a program can check before writing any of them.";
  "ALL OR NOTHING. Every pick is checked first and every refusal is gathered, so one run names every pick that has to be redone; and nothing is written unless all of them pass, so a chapter is never left half drafted with no record of which half.";
  "A PICK ALREADY KEPT FOR A TURN THE FILE DOES NOT NAME IS LEFT ALONE, so a file holding only the redone picks can be written over a chapter without losing the rest.";
  arguments_assert(arguments, 2);
  let drafted = await file_read_json(file_path);
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let arcs = await g_arc_written_chapter(chapter_code);
  let chapter = await g_arc_wrong_chapter(chapter_code);
  let refused = [];
  let people = [];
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
    let numbered = g_arc_turns_numbered(arc);
    let picked = g_arc_chapter_person_or_null(chapter, index);
    if (equal(picked, null)) {
      picked = {};
    }
    let turns = property_get(drafted, index_text);
    for (let number_text of object_property_names(turns)) {
      let number = number_from_text(number_text);
      let reference = property_get(turns, number_text);
      try {
        picked[String(number)] = g_arc_wrong_pick(
          passages,
          numbered,
          number,
          reference,
        );
      } catch (e) {
        list_add(refused, {
          index,
          number,
          reference,
          error: e.message,
        });
      }
    }
    list_add(people, {
      index,
      arc: picked,
    });
  }
  let passed = list_empty_is(refused);
  assert_json(passed, {
    chapter_code,
    refused,
    hint: "no pick was written; redo the refused ones in the file and run it again",
  });
  let path = g_arc_wrong_write_path(chapter_code);
  let kept = chapter;
  for (let person of people) {
    let index = property_get(person, "index");
    let arc = property_get(person, "arc");
    await g_arc_person_replaced_write(path, kept, chapter_code, index, arc);
    kept = await g_arc_wrong_chapter(chapter_code);
  }
  let r = {
    path,
    people: list_size(people),
  };
  return r;
}
