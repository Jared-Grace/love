import { less_than_equal } from "./less_than_equal.mjs";
import { fn_name } from "./fn_name.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { integer_is_assert } from "./integer_is_assert.mjs";
import { list_index_of } from "./list_index_of.mjs";
import { assert_json } from "./assert_json.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { list_add } from "./list_add.mjs";
export function app_learn_js_happy_pieces_run(lesson_ids, lesson_id, count) {
  "$plain lesson_id";
  "$plain count";
  ("a run of count lessons of the code course in a row, starting at the one with this id, cut into pieces of one lesson each for ",
    fn_name("app_learn_js_happy_url_pieces_walked"),
    " - each from a link at its own lesson and each stopping where the lesson after it starts");
  ("For trying a walk shared out between browsers on a few lessons in minutes, before trusting it with the whole course for hours. The last piece stops at the lesson after the run, or at the end of the course when the run reaches it.");
  arguments_assert(arguments, 3);
  ("a count that arrives as text from a command line would be joined on rather than added, and the run would silently be some other length");
  integer_is_assert(count);
  let first = list_index_of(lesson_ids, lesson_id);
  let found = greater_than_equal(first, 0);
  assert_json(found, {
    lesson_id,
    hint: "no lesson with this id is among the lessons given",
  });
  let size = list_size(lesson_ids);
  let after = first + count;
  ("2026-12-25, so the last lesson of the course can be walked on its own: a run that ends with the course walks its last piece to the note that says there are no more lessons, as the last piece of ",
    fn_name("app_learn_js_happy_pieces_course"),
    " does. Only a run that would go past the end is refused.");
  let within = less_than_equal(after, size);
  assert_json(within, {
    lesson_id,
    count,
    size,
    hint: "the run goes past the last lesson of the course",
  });
  let pieces = [];
  for (let index = first; less_than(index, after); index++) {
    let until_id = null;
    if (less_than(index + 1, size)) {
      until_id = list_get(lesson_ids, index + 1);
    }
    let piece = {
      lesson_id: list_get(lesson_ids, index),
      until_id,
    };
    list_add(pieces, piece);
  }
  return pieces;
}
