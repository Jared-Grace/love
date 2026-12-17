import { property_exists_not } from "./property_exists_not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { g_sermon_chapter_passages_chaptered } from "./g_sermon_chapter_passages_chaptered.mjs";
import { list_map } from "./list_map.mjs";
import { g_passage_reference } from "./g_passage_reference.mjs";
import { g_passage_pairs_keys } from "./g_passage_pairs_keys.mjs";
import { list_add } from "./list_add.mjs";
import { property_get } from "./property_get.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { assert_json } from "./assert_json.mjs";
import { g_passage_pairs_write_path } from "./g_passage_pairs_write_path.mjs";
import { json_format_to } from "./json_format_to.mjs";
import { file_overwrite_uncached } from "./file_overwrite_uncached.mjs";
import { list_size } from "./list_size.mjs";
import { object_property_names } from "./object_property_names.mjs";
import { not } from "./not.mjs";
export async function g_passage_pairs_write_file(chapter_code, file_path) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "$path file_path";
  "the file is a draft a person or a model wrote: an object keyed by two of the chapter's citations joined by a bar, each holding how far apart the two passages' points are. It is read as data and nothing in it runs.";
  "Keep how far apart every two passages of one chapter are, judged by reading: 0 when either could pass as the answer where the other is right, 1 when they share a point, 2 when they share a topic but make different points, 3 when they are unrelated.";
  "STANDING NEAR EACH OTHER IS NOT SHARING A POINT. Two passages from one list - the qualities of an elder, say - can make points nobody would mix up, and scoring them close for where they sit took a fair choice off every turn that could have used it.";
  "IT IS JUDGED ONCE PER PAIR AND NEVER PER TURN. Scripture does not change while the arcs are still being rewritten, so a pair judged today holds through every rewrite; and a chapter of a dozen passages has under a hundred pairs against hundreds of turns, so the reading is spent where it lasts.";
  "EVERY PAIR OR NOTHING. A chapter with one pair missing would let a picker treat the missing pair as unjudged and so as safe, which is the one reading it must never get; so the draft has to name every pair exactly once, in the order the chapter gives them, and nothing is written otherwise.";
  arguments_assert(arguments, 2);
  let drafted = await file_read_json(file_path);
  let passages = await g_sermon_chapter_passages_chaptered(chapter_code);
  let references = list_map(passages, g_passage_reference);
  let expected = g_passage_pairs_keys(references);
  let refused = [];
  let pairs = {};
  for (let key of expected) {
    let missing = property_exists_not(drafted, key);
    if (missing) {
      list_add(refused, {
        key,
        error: "missing",
      });
      continue;
    }
    let score = property_get(drafted, key);
    let allowed = list_includes([0, 1, 2, 3], score);
    if (not(allowed)) {
      list_add(refused, {
        key,
        score,
        error: "a score is 0, 1, 2 or 3",
      });
      continue;
    }
    pairs[key] = score;
  }
  for (let key of object_property_names(drafted)) {
    let known = list_includes(expected, key);
    if (not(known)) {
      list_add(refused, {
        key,
        error: "not a pair of this chapter's passages, in the chapter's order",
      });
    }
  }
  let passed = list_empty_is(refused);
  assert_json(passed, {
    chapter_code,
    refused,
    hint: "nothing was written; fix the refused pairs in the file and run it again",
  });
  let path = g_passage_pairs_write_path(chapter_code);
  let contents = json_format_to({
    chapter_code,
    pairs,
  });
  await file_overwrite_uncached(path, contents);
  let r = {
    path,
    pairs: list_size(expected),
  };
  return r;
}
