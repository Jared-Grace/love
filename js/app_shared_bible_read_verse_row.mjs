import { app_shared_bible_read_verse_row_show } from "./app_shared_bible_read_verse_row_show.mjs";
import { app_shared_bible_read_selection_persist } from "./app_shared_bible_read_selection_persist.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { verse_number_key } from "./verse_number_key.mjs";
import { property_get } from "./property_get.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { ebible_chapter_code_to_book } from "./ebible_chapter_code_to_book.mjs";
import { ebible_book_code_to_name } from "./ebible_book_code_to_name.mjs";
import { ebible_chapter_code_to_name } from "./ebible_chapter_code_to_name.mjs";
import { app_shared_bible_languages_verses_first_text } from "./app_shared_bible_languages_verses_first_text.mjs";
import { app_shared_bible_read_verse_row_grid } from "./app_shared_bible_read_verse_row_grid.mjs";
import { app_shared_bible_toggle_update } from "./app_shared_bible_toggle_update.mjs";
import { list_clear } from "./list_clear.mjs";
import { invoke_multiple } from "./invoke_multiple.mjs";
import { app_shared_bible_read_verse_row_cells } from "./app_shared_bible_read_verse_row_cells.mjs";
import { app_shared_bible_read_verse_actions } from "./app_shared_bible_read_verse_actions.mjs";
import { list_add } from "./list_add.mjs";
export async function app_shared_bible_read_verse_row(
  v,
  {
    chapter_code,
    books_en,
    content,
    updates,
    verse_numbers_chosen,
    languages_verses,
    dismiss_help,
    max,
    count_status,
    show_language_names,
    verse_action,
    context,
    languages_chosen,
    verse_rows,
  },
) {
  arguments_assert(arguments, 2);
  let property_name = verse_number_key();
  let verse_number_v = property_get(v, property_name);
  let verse_chapter_code = property_get_or(v, "chapter_code", chapter_code);
  let verse_book_code = ebible_chapter_code_to_book(verse_chapter_code);
  let verse_book_name = ebible_book_code_to_name(books_en, verse_book_code);
  let verse_chapter_name = ebible_chapter_code_to_name(verse_chapter_code);
  let first_text = app_shared_bible_languages_verses_first_text(
    languages_verses,
    verse_number_v,
  );
  let p = app_shared_bible_read_verse_row_grid(content, first_text);
  ("nothing follows the scripture when a whole chapter is being read. A copy taken here may run over many verses, and the only things the readers put after a verse - the words of it explained one at a time - belong to a screen showing a single verse, so there is nothing here that could be put after which one.");
  let lines_copy_extra = [];
  let r = app_shared_bible_toggle_update(
    updates,
    {
      verse_numbers_chosen,
      chapter_code: verse_chapter_code,
      languages_verses,
      lines_copy_extra,
    },
    verse_number_v,
    p,
  );
  let select = property_get(r, "select");
  function select_persist() {
    select();
    app_shared_bible_read_selection_persist(
      verse_numbers_chosen,
      dismiss_help,
      max,
      count_status,
      context,
      chapter_code,
    );
  }
  ("unpicking every verse is written down the same way picking one is, and every row redrawn, since every row may have been picked.");
  function clear() {
    list_clear(verse_numbers_chosen);
    invoke_multiple(updates);
    app_shared_bible_read_selection_persist(
      verse_numbers_chosen,
      dismiss_help,
      max,
      count_status,
      context,
      chapter_code,
    );
  }
  app_shared_bible_read_verse_row_cells(
    p,
    verse_number_v,
    select_persist,
    languages_verses,
    show_language_names,
    verse_chapter_code,
  );
  let update = property_get(r, "update");
  let r2 = app_shared_bible_read_verse_actions({
    content,
    verse_chapter_name,
    verse_book_name,
    verse_number_v,
    verse_action,
    context,
    verse_chapter_code,
    verse_numbers_chosen,
    languages_chosen,
    languages_verses,
    clear,
  });
  let verse_buttons = property_get(r2, "verse_buttons");
  let actions = property_get(r2, "actions");
  let clear_button = property_get(r2, "clear_button");
  function row_update() {
    let r3 = app_shared_bible_read_verse_row_show(
      update,
      verse_numbers_chosen,
      verse_number_v,
      actions,
      verse_buttons,
      clear_button,
    );
    return r3;
  }
  list_add(verse_rows, {
    verse_number: verse_number_v,
    p,
  });
  return row_update;
}
