import { math_max } from "./math_max.mjs";
import { subtract } from "./subtract.mjs";
import { ebible_chapter_code_to_book } from "./ebible_chapter_code_to_book.mjs";
import { g_sermon_chapter_codes_all } from "./g_sermon_chapter_codes_all.mjs";
import { equal } from "./equal.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_sort_number_mapper } from "./list_sort_number_mapper.mjs";
import { ebible_chapter_code_to_number } from "./ebible_chapter_code_to_number.mjs";
import { list_index_of } from "./list_index_of.mjs";
export async function g_arc_chapter_codes_neighbours(chapter_code) {
  "The chapters one person's arc may stand on: its own, and the written chapter on either side of it in the same book.";
  "$plain chapter_code";
  "WHY A NEIGHBOUR AT ALL. Some chapters are a list of names or a run of war with nothing a person could hold onto, and some Psalms are two verses. Arcs are independent and are not scheduled in step with the preaching, so a person filed under one chapter may centre on a verse next door without being early or late for anything.";
  "ONE ON EACH SIDE AND THE SAME BOOK, so the arc still belongs to the place it is filed under. A book's edge stops the reach rather than crossing into the next book.";
  "Only chapters that have a written sermon count, because a passage is offered from a sermon - a chapter without one has nothing to cite.";
  let book = ebible_chapter_code_to_book(chapter_code);
  let written = await g_sermon_chapter_codes_all();
  function of_book(code) {
    let b = ebible_chapter_code_to_book(code);
    let same = equal(b, book);
    return same;
  }
  let mine = list_filter(written, of_book);
  let sorted = list_sort_number_mapper(mine, ebible_chapter_code_to_number);
  let at = list_index_of(sorted, chapter_code);
  let b2 = subtract(at, 1);
  let start = math_max(0, b2);
  let r = sorted.slice(start, at + 2);
  return r;
}
