import { list_first } from "./list_first.mjs";
import { list_last } from "./list_last.mjs";
import { greater_than } from "./greater_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { g_verify_chapter_state_approved_is } from "./g_verify_chapter_state_approved_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_add } from "./list_add.mjs";
import { list_unique } from "./list_unique.mjs";
import { g_chapter_code_next } from "./g_chapter_code_next.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_map_unordered_async } from "./list_map_unordered_async.mjs";
export async function g_verify_done_generic(
  codes,
  approved_listed,
  chapter_next,
  chapter_exists,
) {
  arguments_assert(arguments, 4);
  ("Which chapters and which books the sermon review has finished, so its choosers colour them green the way the Bible recorder colours what it has recorded. The getters are what differs between this machine and a page reading the bucket: where a chapter stands, and whether a chapter has passages to write.");
  ("A CHAPTER IS FINISHED when every passage in it is written and approved.");
  ("A BOOK IS FINISHED when every chapter it has is - counted from its first chapter up to the last one with passages to write, not only the chapters written so far. REJECTED: green once every WRITTEN chapter is approved, as the recorder does over the chapters it offers - here the offered chapters are only the written ones, so a book one chapter into a sermon would read as finished.");
  ("ONLY A CHAPTER WITH AN APPROVAL ON FILE IS ASKED where it stands. One with none has nothing approved, so it can be neither finished nor started: a written passage it holds is still waiting for review, and one with nothing written is not finished either. Asking all of them meant three downloads for every written chapter of the Bible on every page load, and nearly none of them has an approval.");
  function listed_is(code) {
    let r0 = list_includes(approved_listed, code);
    return r0;
  }
  let asked = list_filter(codes, listed_is);
  let states = await list_map_unordered_async(asked, chapter_next);
  let chapters = [];
  let started = [];
  for (let state of states) {
    let code = property_get(state, "chapter");
    if (g_verify_chapter_state_approved_is(state)) {
      list_add(chapters, code);
    }
    let approved_keys = property_get(state, "approved_keys");
    if (greater_than(approved_keys.length, 0)) {
      list_add(started, code);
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
    while (await chapter_exists(code)) {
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
  ("A BOOK IS IN PROGRESS when at least one passage in it is approved and the book is not finished. It is paired with where review picks up: its first written chapter not yet finished, or its last written chapter when every written one is - opening a chapter already opens its first passage not yet approved.");
  let list2 = started.map(book_of);
  let started_books = list_unique(list2);
  let progress = [];
  for (let book_code of started_books) {
    if (list_includes(books, book_code)) {
      continue;
    }
    function in_book_started(c) {
      let left3 = book_of(c);
      let r4 = equal(left3, book_code);
      return r4;
    }
    let written = codes.filter(in_book_started).sort();
    function unfinished(c) {
      let b2 = list_includes(chapters, c);
      let r5 = not(b2);
      return r5;
    }
    let open = written.filter(unfinished);
    let chapter_code = greater_than(open.length, 0)
      ? list_first(open)
      : list_last(written);
    list_add(progress, {
      book_code,
      chapter_code,
    });
  }
  let r2 = {
    chapters,
    books,
    progress,
  };
  return r2;
}
