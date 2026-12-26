import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_centered } from "./html_div_centered.mjs";
import { app_shared_spaced_small_gap } from "./app_shared_spaced_small_gap.mjs";
import { html_style_margin_bottom } from "./html_style_margin_bottom.mjs";
import { app_g_chapter_chooser_books_chapters } from "./app_g_chapter_chooser_books_chapters.mjs";
import { g_verify_book_name } from "./g_verify_book_name.mjs";
import { ebible_chapter_code_to_name } from "./ebible_chapter_code_to_name.mjs";
import { list_get_or_null } from "./list_get_or_null.mjs";
import { subtract } from "./subtract.mjs";
import { app_g_chapter_chooser_books_panel } from "./app_g_chapter_chooser_books_panel.mjs";
import { app_g_chapter_chooser_panel } from "./app_g_chapter_chooser_panel.mjs";
import { app_g_chapter_chooser_chapters_panel } from "./app_g_chapter_chooser_chapters_panel.mjs";
import { not_equal } from "./not_equal.mjs";
import { app_shared_button_arrow_previous_notext } from "./app_shared_button_arrow_previous_notext.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { app_shared_button_arrow_next_notext } from "./app_shared_button_arrow_next_notext.mjs";
export function app_g_chapter_chooser(
  wrap,
  chapter_codes,
  done,
  chapter_code,
  go,
) {
  "The row across the top of the verify page that says where you are and moves you, laid out as the Bible readers lay theirs: back a chapter, the book, the chapter, on a chapter. The book opens the readers' own book picker and the chapter their own chapter picker, each offering only what has a sermon written.";
  "THE ARROWS STEP THROUGH WRITTEN CHAPTERS ONLY, in Bible order and across books, so a reviewer is never walked onto a chapter with nothing in it; at either end of what is written the arrow is left off rather than drawn doing nothing.";
  "WHERE A CHOSEN CHAPTER GOES IS HANDED IN, because the pages that offer this row move to a chapter differently: one walks the whole page over to a new address, another draws the chapter where it stands.";
  ("WHAT IS FINISHED IS HANDED IN, as the chapters and the books to colour green, so a finished book or chapter reads the same here as in the Bible recorder.");
  arguments_assert(arguments, 5);
  let bar = html_div_centered(wrap);
  let gap = app_shared_spaced_small_gap();
  html_style_margin_bottom(bar, gap);
  let books_chapters = app_g_chapter_chooser_books_chapters(chapter_codes);
  let ordered = books_chapters.ordered;
  let book_code = chapter_code.slice(0, 3);
  let book_name = g_verify_book_name(book_code);
  let chapter_name = ebible_chapter_code_to_name(chapter_code);
  let destination = book_name + " " + chapter_name;
  ("indexOf rather than a throwing lookup: a chapter opened by its address before anything was written in it is still a place to stand, with every written chapter ahead of it");
  let index = ordered.indexOf(chapter_code);
  let index2 = subtract(index, 1);
  let previous = list_get_or_null(ordered, index2);
  let next = list_get_or_null(ordered, index + 1);
  function previous_go() {
    go(previous);
  }
  function next_go() {
    go(next);
  }
  function on_book() {
    app_g_chapter_chooser_books_panel(
      destination,
      books_chapters,
      done,
      chapter_code,
      go,
    );
  }
  function on_chapter() {
    let panel = app_g_chapter_chooser_panel();
    app_g_chapter_chooser_chapters_panel(
      panel,
      destination,
      books_chapters.book_chapters,
      done,
      book_code,
      chapter_code,
      go,
    );
  }
  if (not_equal(previous, null)) {
    app_shared_button_arrow_previous_notext(bar, previous_go);
  }
  app_shared_button(bar, book_name, on_book);
  app_shared_button(bar, chapter_name, on_chapter);
  if (not_equal(next, null)) {
    app_shared_button_arrow_next_notext(bar, next_go);
  }
}
