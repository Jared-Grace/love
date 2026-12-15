import { arguments_assert } from "./arguments_assert.mjs";
import { html_div } from "./html_div.mjs";
import { app_shared_spaced_small_gap } from "./app_shared_spaced_small_gap.mjs";
import { html_style_margin_bottom } from "./html_style_margin_bottom.mjs";
import { not } from "./not.mjs";
import { ebible_book_codes } from "./ebible_book_codes.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_g_verify_home_book_row } from "./app_g_verify_home_book_row.mjs";
export function app_g_verify_home_chapter_grid(
  wrap,
  chapter_codes,
  chapter_code,
) {
  "The band of chapter buttons across the top of the verify screen, one row for each book that has any sermon written in it, in Bible order. Every chapter that has been written is reachable from every other, so a reviewer moves around the whole body of work without going back anywhere first.";
  arguments_assert(arguments, 3);
  let cbar = html_div(wrap);
  let value = app_shared_spaced_small_gap();
  html_style_margin_bottom(cbar, value);
  let book_order = [];
  let book_chapters = {};
  function lambda3(code) {
    let book = code.slice(0, 3);
    if (not(book_chapters[book])) {
      book_chapters[book] = [];
      book_order.push(book);
    }
    book_chapters[book].push(code);
  }
  chapter_codes.forEach(lambda3);
  ("books run in Bible order, the order the Bible readers list them in; a book that order does not know still gets its row, after the rest, so no written chapter goes unreachable");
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
  let ordered = canon.filter(written).concat(v);
  function book_row(book) {
    let r = app_g_verify_home_book_row(book, cbar, chapter_code, book_chapters);
    return r;
  }
  ordered.forEach(book_row);
}
