import { arguments_assert } from "./arguments_assert.mjs";
import { g_passage_pairs_write_path } from "./g_passage_pairs_write_path.mjs";
import { file_read_json } from "./file_read_json.mjs";
import { property_get } from "./property_get.mjs";
export async function g_passage_pairs_chapter(chapter_code) {
  "$plain chapter_code";
  "the code is a chapter's name, like 1JN01, chosen from the Bible's own book and chapter numbering. It names a store entry and nothing that runs.";
  "How far apart every two passages of one chapter were judged to be, keyed by the two citations joined by a bar.";
  "A CHAPTER WITH NO SCORES STOPS THE READING rather than coming back empty. Empty would read as nothing being close to anything, which is the one reading a picker of wrong answers must never be handed.";
  arguments_assert(arguments, 1);
  let path = g_passage_pairs_write_path(chapter_code);
  let chapter = await file_read_json(path);
  let pairs = property_get(chapter, "pairs");
  return pairs;
}
