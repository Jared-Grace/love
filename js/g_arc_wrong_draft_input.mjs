import { arguments_assert } from "./arguments_assert.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { list_add } from "./list_add.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { g_arc_answer_passage } from "./g_arc_answer_passage.mjs";
export async function g_arc_wrong_draft_input(chapter_code) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "Everything a person picking wrong passages for one chapter needs to read, and nothing else: the chapter's passages with their words, and every turn of every written arc with what the person said, the passage that answers it, and the answer the turn before was given.";
  "IT IS SHORT ON PURPOSE. The review cards carry notes, marks and history a picker never reads, and a chapter holds hundreds of turns, so handing those over would spend most of the reading on things that do not decide a pick.";
  "PEOPLE ARE KEYED BY THE NUMBER THE STORE FILES THEM UNDER, the same number the batch writer takes back, so a pick cannot land on a different person who happens to share a name.";
  arguments_assert(arguments, 1);
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let offered = [];
  for (let passage of passages) {
    list_add(offered, {
      reference: g_passage_reference(passage),
      scripture: property_get(passage, "scripture"),
    });
  }
  let arcs = await g_arc_written_chapter(chapter_code);
  let people = [];
  for (let item of arcs) {
    let arc = property_get(item, "arc");
    let numbered = g_arc_turns_numbered(arc);
    let turns = [];
    let previous = null;
    for (let entry of numbered) {
      let turn = property_get(entry, "turn");
      let reference_written = property_get(turn, "reference");
      let passage = g_arc_answer_passage(passages, reference_written);
      let answer = g_passage_reference(passage);
      list_add(turns, {
        number: property_get(entry, "number"),
        before: property_get(turn, "before"),
        answer,
        previous,
      });
      previous = answer;
    }
    list_add(people, {
      index: property_get(item, "index"),
      turns,
    });
  }
  let r = {
    chapter_code,
    passages: offered,
    people,
  };
  return r;
}
