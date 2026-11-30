import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { app_shared_bible_passage_done_name } from "./app_shared_bible_passage_done_name.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_filter } from "./list_filter.mjs";
export function app_shared_bible_passages_done_in(
  passages,
  chapter_code,
  names,
) {
  "$plain chapter_code";
  "The passages of one chapter that are finished, out of the ones handed in - the same objects, so they can be found again in the list the buttons were drawn from.";
  arguments_assert(arguments, 3);
  function lambda(passage) {
    let verse_numbers = property_get(passage, "verse_numbers");
    let name = app_shared_bible_passage_done_name(chapter_code, verse_numbers);
    let done = list_includes(names, name);
    return done;
  }
  let finished = list_filter(passages, lambda);
  return finished;
}
