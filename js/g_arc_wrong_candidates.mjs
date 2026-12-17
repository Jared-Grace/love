import { arguments_assert } from "./arguments_assert.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { list_map } from "./list_map.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { g_passage_pairs_chapter } from "./g_passage_pairs_chapter.mjs";
import { g_arc_written_chapter } from "./g_arc_written_chapter.mjs";
import { property_get } from "./property_get.mjs";
import { g_arc_turns_numbered } from "./g_arc_turns_numbered.mjs";
import { g_arc_answer_passage } from "./g_arc_answer_passage.mjs";
import { g_passage_verses_apart } from "./g_passage_verses_apart.mjs";
import { g_passage_pair_score } from "./g_passage_pair_score.mjs";
import { list_add } from "./list_add.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { subtract } from "./subtract.mjs";
import { greater_than } from "./greater_than.mjs";
import { not } from "./not.mjs";
export async function g_arc_wrong_candidates(chapter_code, count) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "$plain count";
  "the count is how many candidates each turn is offered, written as digits.";
  "For every turn of every written arc in one chapter, the few passages that may stand as its wrong answer, best first: the first half of picking a wrong passage, done by rule so that the reading left over is one question per turn.";
  "ONLY PAIRS JUDGED APART ARE OFFERED. A passage whose pair with the answer was scored 0 or 1 - could pass as the answer, or shares its point - is never offered; 3 comes before 2. The turn's own answer, the answer the turn before was given, and any passage beside the answer's verses are left out, the same rules the writer checks.";
  "THE LEAST USED COMES FIRST among equals. Choosing the safest passage every time sent most of a chapter to the one or two passages that fit nothing, and a player who learns that one passage is never right stops reading; so every turn's first candidate is counted, and the next turn's equals are ordered by that count.";
  "WHAT THE PERSON SAID IS NOT CHECKED HERE. A passage far from the answer can still fit the words of the turn - 'Who is our Saviour?' answered by one verse naming the Savior, while another verse names Him too - and only reading decides that; so this hands over the turn's words with its candidates for that reading to be made.";
  arguments_assert(arguments, 2);
  let wanted = number_from_text(count);
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let references = list_map(passages, g_passage_reference);
  let pairs = await g_passage_pairs_chapter(chapter_code);
  let arcs = await g_arc_written_chapter(chapter_code);
  let used = {};
  for (let reference of references) {
    used[reference] = 0;
  }
  let turns = [];
  for (let item of arcs) {
    let index = property_get(item, "index");
    let arc = property_get(item, "arc");
    let numbered = g_arc_turns_numbered(arc);
    let previous = null;
    for (let entry of numbered) {
      let turn = property_get(entry, "turn");
      let reference_written = property_get(turn, "reference");
      let answer_passage = g_arc_answer_passage(passages, reference_written);
      let answer = g_passage_reference(answer_passage);
      let allowed = [];
      for (let passage of passages) {
        let reference = g_passage_reference(passage);
        if (equal(reference, answer) || equal(reference, previous)) {
          continue;
        }
        let b2 = g_passage_verses_apart(answer_passage, passage);
        if (not(b2)) {
          continue;
        }
        let score = g_passage_pair_score(pairs, references, answer, reference);
        if (less_than(score, 2)) {
          continue;
        }
        list_add(allowed, {
          reference,
          score,
          used: used[reference],
          order: references.indexOf(reference),
        });
      }
      function lambda(a, b) {
        let r2 =
          subtract(b.score, a.score) ||
          subtract(a.used, b.used) ||
          subtract(a.order, b.order);
        return r2;
      }
      allowed.sort(lambda);
      function lambda2(c) {
        let r3 = c.reference;
        return r3;
      }
      let candidates = allowed.slice(0, wanted).map(lambda2);
      if (greater_than(candidates.length, 0)) {
        used[candidates[0]] = used[candidates[0]] + 1;
      }
      list_add(turns, {
        index,
        number: property_get(entry, "number"),
        before: property_get(turn, "before"),
        answer,
        candidates,
      });
      previous = answer;
    }
  }
  let offered = [];
  for (let passage of passages) {
    list_add(offered, {
      reference: g_passage_reference(passage),
      scripture: property_get(passage, "scripture"),
    });
  }
  let r = {
    chapter_code,
    passages: offered,
    turns,
  };
  return r;
}
