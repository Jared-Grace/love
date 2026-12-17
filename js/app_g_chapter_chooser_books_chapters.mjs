import { arguments_assert } from "./arguments_assert.mjs";
import { property_exists_not } from "./property_exists_not.mjs";
import { property_set } from "./property_set.mjs";
import { property_get } from "./property_get.mjs";
import { ebible_book_codes } from "./ebible_book_codes.mjs";
import { list_includes } from "./list_includes.mjs";
import { not } from "./not.mjs";
export function app_g_chapter_chooser_books_chapters(chapter_codes) {
  "The written chapters sorted under their books: the books that have any sermon written, in Bible order, each with the chapters written in it, and every written chapter in one line in that same order.";
  "books run in Bible order, the order the Bible readers list them in; a book that order does not know still comes, after the rest, so no written chapter goes unreachable";
  arguments_assert(arguments, 1);
  let book_order = [];
  let book_chapters = {};
  function chapter_add(code) {
    let book = code.slice(0, 3);
    if (property_exists_not(book_chapters, book)) {
      property_set(book_chapters, book, []);
      book_order.push(book);
    }
    let chapters = property_get(book_chapters, book);
    chapters.push(code);
  }
  chapter_codes.forEach(chapter_add);
  let canon = ebible_book_codes();
  function written(book) {
    let r2 = list_includes(book_order, book);
    return r2;
  }
  function unknown(book) {
    let b = list_includes(canon, book);
    let r3 = not(b);
    return r3;
  }
  let v = book_order.filter(unknown);
  let books = canon.filter(written).concat(v);
  function chapters_of(book) {
    let r4 = property_get(book_chapters, book);
    return r4;
  }
  let ordered = books.map(chapters_of).flat();
  let r = {
    books,
    book_chapters,
    ordered,
  };
  return r;
}
