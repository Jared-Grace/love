import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { ebible_index_flat_book_chapter_codes } from "./ebible_index_flat_book_chapter_codes.mjs";
import { app_shared_bible_chapter_started_is } from "./app_shared_bible_chapter_started_is.mjs";
import { list_all } from "./list_all.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_add_multiple } from "./list_add_multiple.mjs";
import { app_shared_bible_chapters_done } from "./app_shared_bible_chapters_done.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_map_property } from "./list_map_property.mjs";
export async function app_shared_bible_books_done(context, list, books, names) {
  "The codes of the books, out of the ones handed in, whose offered chapters are all finished - the chapters the reader's bibles and this app offer, the same ones the chapter list shows, so a book turns green exactly when every chapter in its list is green.";
  "A book with a chapter nobody has started is ruled out from the names alone, so the whole canon costs nothing until somebody has recorded. The chapters of the books left are then asked about ALL AT ONCE (human 2026-12-01: the green came in late), not book by book and chapter by chapter.";
  arguments_assert(arguments, 4);
  function chapter_codes_of(book) {
    let book_code = property_get(book, "book_code");
    let chapter_codes = ebible_index_flat_book_chapter_codes(list, book_code);
    return chapter_codes;
  }
  function started_all(book) {
    let chapter_codes = chapter_codes_of(book);
    function started(chapter_code) {
      let s = app_shared_bible_chapter_started_is(chapter_code, names);
      return s;
    }
    let all = list_all(chapter_codes, started);
    return all;
  }
  let candidates = list_filter(books, started_all);
  let asked = [];
  for (let book of candidates) {
    let items = chapter_codes_of(book);
    list_add_multiple(asked, items);
  }
  let done_chapters = await app_shared_bible_chapters_done(
    context,
    asked,
    names,
  );
  function done_all(book) {
    let chapter_codes = chapter_codes_of(book);
    function done(chapter_code) {
      let d = list_includes(done_chapters, chapter_code);
      return d;
    }
    let all = list_all(chapter_codes, done);
    return all;
  }
  let finished_books = list_filter(candidates, done_all);
  let finished = list_map_property(finished_books, "book_code");
  return finished;
}
