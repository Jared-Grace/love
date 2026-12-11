import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_read_persist_selection } from "./app_shared_bible_read_persist_selection.mjs";
import { app_shared_bible_read_count_refresh } from "./app_shared_bible_read_count_refresh.mjs";
import { app_shared_bible_passage_kept_set } from "./app_shared_bible_passage_kept_set.mjs";
export function app_shared_bible_read_selection_persist(
  verse_numbers_chosen,
  dismiss_help,
  max,
  count_status,
  context,
  chapter_code,
) {
  arguments_assert(arguments, 6);
  app_shared_bible_read_persist_selection(verse_numbers_chosen);
  dismiss_help();
  app_shared_bible_read_count_refresh(verse_numbers_chosen, max, count_status);
  ("Picking a verse moves where you are reading just as truly as turning the page does, so the passage is written down again here. Turning the page draws the reading afresh and the drawing writes it down; picking a verse changes only this row and the link, and nothing draws, so a note taken at drawing time alone would keep saying the chapter somebody arrived at hours ago.");
  app_shared_bible_passage_kept_set(
    context,
    chapter_code,
    verse_numbers_chosen,
  );
}
