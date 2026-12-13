import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { not } from "./not.mjs";
import { less_than } from "./less_than.mjs";
import { app_learn_js_lessons_fns_shown } from "./app_learn_js_lessons_fns_shown.mjs";
import { list_size } from "./list_size.mjs";
import { greater_than } from "./greater_than.mjs";
export function app_learn_js_lesson_place_from_shown_or_null(shown_text) {
  arguments_assert(arguments, 1);
  ("the 1-based place in the shown lessons of the lesson a learner sees numbered shown_text, the way back from the number to the place; nothing where shown_text is not a lesson number at all - not a whole number, below 1, past the last lesson, or a number holding 666, which no lesson wears");
  ("2026-12-13, at the human's asking, for typing a lesson number in settings. It counts up the shown numbers the same way ",
    fn_name("app_learn_js_lesson_number_shown"),
    " does, so the two always agree");
  let shown = Number(shown_text);
  let whole = Number.isInteger(shown);
  if (not(whole)) {
    return null;
  }
  if (less_than(shown, 1)) {
    return null;
  }
  let digits = String(shown);
  if (digits.includes("666")) {
    return null;
  }
  let fns = app_learn_js_lessons_fns_shown();
  let total = list_size(fns);
  let place = 0;
  let number = 0;
  while (less_than(number, shown)) {
    number = number + 1;
    let number_digits = String(number);
    let b = number_digits.includes("666");
    if (not(b)) {
      place = place + 1;
    }
  }
  if (greater_than(place, total)) {
    return null;
  }
  return place;
}
