import { arguments_assert } from "./arguments_assert.mjs";
import { g_verify_chapters_available } from "./g_verify_chapters_available.mjs";
import { property_get } from "./property_get.mjs";
import { g_verify_chapter_next } from "./g_verify_chapter_next.mjs";
import { g_verify_chapter_state_approved_is } from "./g_verify_chapter_state_approved_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { list_unique } from "./list_unique.mjs";
import { g_chapter_code_next } from "./g_chapter_code_next.mjs";
import { g_sermon_generate_chapter_exists } from "./g_sermon_generate_chapter_exists.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
export async function g_verify_done() {
  arguments_assert(arguments, 0);
  ("Which chapters and which books the sermon review has finished, so its choosers colour them green the way the Bible recorder colours what it has recorded.");
  ("A CHAPTER IS FINISHED when every passage in it is written and approved.");
  ("A BOOK IS FINISHED when every chapter it has is - counted from its first chapter up to the last one with passages to write, not only the chapters written so far. REJECTED: green once every WRITTEN chapter is approved, as the recorder does over the chapters it offers - here the offered chapters are only the written ones, so a book one chapter into a sermon would read as finished.");
  let available = await g_verify_chapters_available();
  let codes = property_get(available, "chapters");
  let chapters = [];
  for (let code of codes) {
    let state = await g_verify_chapter_next(code);
    if (g_verify_chapter_state_approved_is(state)) {
      list_add(chapters, code);
    }
  }
  function book_of(code) {
    let r = code.slice(0, 3);
    return r;
  }
  let list = chapters.map(book_of);
  let candidates = list_unique(list);
  let books = [];
  for (let book of candidates) {
    ("The walk starts at the book's lowest written chapter rather than at a spelled-out first chapter, because how many digits a chapter number takes is the code's own business; that chapter is then required to be the first.");
    function in_book(c) {
      let left = book_of(c);
      let r3 = equal(left, book);
      return r3;
    }
    let first = codes.filter(in_book).sort()[0];
    let v = first.slice(3);
    let left2 = Number(v);
    let first_is = equal(left2, 1);
    let code = first;
    let finished = first_is;
    while (await g_sermon_generate_chapter_exists(code)) {
      let b = list_includes(chapters, code);
      if (not(b)) {
        finished = false;
        break;
      }
      code = g_chapter_code_next(code);
    }
    if (finished) {
      list_add(books, book);
    }
  }
  let r2 = {
    chapters,
    books,
  };
  return r2;
}
