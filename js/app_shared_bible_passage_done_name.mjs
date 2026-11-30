import { arguments_assert } from "./arguments_assert.mjs";
import { list_join_comma } from "./list_join_comma.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
export function app_shared_bible_passage_done_name(
  chapter_code,
  verse_numbers,
) {
  "$plain chapter_code";
  "What one finished passage is named by in the list an app hands the choosers: its chapter, a slash, then its verse numbers joined with commas. The slash keeps chapter 1 from matching chapter 10 when a chapter is looked for by the start of the name.";
  arguments_assert(arguments, 2);
  let joined = list_join_comma(verse_numbers);
  let name = text_combine_multiple([chapter_code, "/", joined]);
  return name;
}
