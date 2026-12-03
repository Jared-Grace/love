import { arguments_assert } from "./arguments_assert.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_sort_number_mapper } from "./list_sort_number_mapper.mjs";
import { integer_to_try } from "./integer_to_try.mjs";
import { list_first } from "./list_first.mjs";
import { list_last } from "./list_last.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { text_replace } from "./text_replace.mjs";
import { list_join } from "./list_join.mjs";
import { html_url_without_hash } from "./html_url_without_hash.mjs";
import { app_shared_bible_reference_hash_key } from "./app_shared_bible_reference_hash_key.mjs";
import { app_shared_bible_language_hash_key } from "./app_shared_bible_language_hash_key.mjs";
import { app_shared_bible_copy_text } from "./app_shared_bible_copy_text.mjs";
import { app_shared_bible_share_card } from "./app_shared_bible_share_card.mjs";
export async function app_shared_bible_share({
  book_name,
  chapter_name,
  verse_numbers_chosen,
  languages_chosen,
  languages_verses,
  chapter_code,
  lines_extra,
  share_choices_extra,
}) {
  arguments_assert(arguments, 1);
  ("the verses on screen are handed in as well as the link's parts, because when the phone refuses its own share sheet the card offers the verses themselves to copy or send");
  let sorted = list_copy(verse_numbers_chosen);
  list_sort_number_mapper(sorted, integer_to_try);
  let first = list_first(sorted);
  let last = list_last(sorted);
  let verse_range = first;
  let single = equal(first, last);
  if (not(single)) {
    verse_range = text_combine_multiple([first, "-", last]);
  }
  let book_plus = text_replace(book_name, " ", "+");
  let reference = text_combine_multiple([
    book_plus,
    "+",
    chapter_name,
    ":",
    verse_range,
  ]);
  let languages = list_join(languages_chosen, "+");
  let base = html_url_without_hash();
  ("the two words this link stands on are frozen, so they are read off the functions that hold them rather than spelled into the joined-up text - a word fused into a separator is invisible to everything that watches for a wording change");
  let v = app_shared_bible_reference_hash_key();
  let v2 = app_shared_bible_language_hash_key();
  let url = text_combine_multiple([
    base,
    "#",
    v,
    "=",
    reference,
    ",",
    v2,
    "=",
    languages,
  ]);
  ("2026-11-29: Share always opens our own card, asked for by the human (\"can the share button always be the same?\"). The phone refuses every share sheet after the first in a page until a refresh, so a press that sometimes opened the phone's sheet and sometimes our card would look different from one press to the next. The phone's own sheet is still on the card, as its last button.");
  let text = app_shared_bible_copy_text(
    sorted,
    languages_verses,
    chapter_code,
    lines_extra,
  );
  app_shared_bible_share_card({
    url,
    text,
    single,
    extras: share_choices_extra,
  });
}
