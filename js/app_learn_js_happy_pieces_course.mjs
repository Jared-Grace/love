import { fn_name } from "./fn_name.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_empty_not_is_assert } from "./list_empty_not_is_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_get } from "./list_get.mjs";
import { list_add } from "./list_add.mjs";
export function app_learn_js_happy_pieces_course(lesson_ids) {
  ("the whole code course cut into pieces of one lesson each, for ",
    fn_name("app_learn_js_happy_url_pieces_walked"),
    ": the first from an empty browser, every other one from a link at its own lesson, each stopping where the next one starts, and the last walked to the note that says there are no more lessons");
  ("Given the lessons rather than looking them up, because which lessons a course shows depends on where it is served - the public site shows only the released ones - and only the caller knows where the walk is going.");
  ("One lesson a piece, because the lessons are what differ in cost - a loop lesson is twenty times a plain one - and the smaller the pieces, the less a dear one holds up the browsers once the cheap ones run out.");
  arguments_assert(arguments, 1);
  list_empty_not_is_assert(lesson_ids);
  let pieces = [];
  let size = list_size(lesson_ids);
  for (let index = 0; less_than(index, size); index++) {
    let lesson_id = list_get(lesson_ids, index);
    if (equal(index, 0)) {
      lesson_id = null;
    }
    let until_id = null;
    if (less_than(index + 1, size)) {
      until_id = list_get(lesson_ids, index + 1);
    }
    let piece = {
      lesson_id,
      until_id,
    };
    list_add(pieces, piece);
  }
  return pieces;
}
