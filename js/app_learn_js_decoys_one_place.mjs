import { list_last } from "./list_last.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { text_upper_to } from "./text_upper_to.mjs";
import { text_lower_to } from "./text_lower_to.mjs";
import { app_learn_js_value_kind } from "./app_learn_js_value_kind.mjs";
import { properties_get } from "./properties_get.mjs";
import { property_get } from "./property_get.mjs";
import { property_set } from "./property_set.mjs";
import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { number_is } from "./number_is.mjs";
import { list_add } from "./list_add.mjs";
import { list_is } from "./list_is.mjs";
import { list_size } from "./list_size.mjs";
import { list_take } from "./list_take.mjs";
import { list_skip } from "./list_skip.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_first } from "./list_first.mjs";
import { list_set } from "./list_set.mjs";
import { text_is } from "./text_is.mjs";
import { fruits_of_the_spirit } from "./fruits_of_the_spirit.mjs";
import { list_includes } from "./list_includes.mjs";
import { text_size } from "./text_size.mjs";
import { text_take } from "./text_take.mjs";
import { text_skip } from "./text_skip.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { less_than } from "./less_than.mjs";
import { not_equal } from "./not_equal.mjs";
export function app_learn_js_decoys_one_place(value) {
  arguments_assert(arguments, 1);
  ("2026-12-24, at the human's asking: wrong choices of the same kind as value and wrong in one place only, so none can be ruled out at a glance - for a number one or two either side of it, never below 0 unless it is below 0 itself; for an array the last item or the first left off, or the last item written again as the first; for one of the nine fruits of the Spirit, the other eight, the words the lessons hold their text in; for other text the last letter or the first left off, or the first two swapped; for an object one of its properties left off, or one property's value wrong in one place. Nothing for anything else: true and false have only each other, and a function made up would be one the program never declares");
  ("Not picked: values wrong everywhere, such as a much bigger number or a word of another shape, which the human found too easy to rule out");
  let variants = [];
  if (number_is(value)) {
    let difference = subtract(value, 2);
    let difference2 = subtract(value, 1);
    let neighbors = [difference, difference2, value + 1, value + 2];
    let below_0 = less_than(value, 0);
    for (let neighbor of neighbors) {
      if (below_0 || less_than_equal(0, neighbor)) {
        list_add(variants, neighbor);
      }
    }
    return variants;
  }
  if (list_is(value)) {
    let size = list_size(value);
    if (less_than(1, size)) {
      let count = subtract(size, 1);
      let item = list_take(value, count);
      list_add(variants, item);
      let item2 = list_skip(value, 1);
      list_add(variants, item2);
      let first_again = list_copy(value);
      let index = subtract(size, 1);
      let value2 = list_first(value);
      list_set(first_again, index, value2);
      list_add(variants, first_again);
      ("2026-12-29: and the last item made wrong in one place itself, as [2, 2, 2] to [2, 2, 3], so an array whose items are all alike, whose other wrong arrays all come out [2, 2] or itself, still has two of its own kind to stand beside it. Last, so an array the ones above already serve keeps the choices it had");
      let last = list_last(value);
      let last_changes = app_learn_js_decoys_one_place(last);
      for (let last_change of last_changes) {
        let last_changed = list_copy(value);
        list_set(last_changed, index, last_change);
        list_add(variants, last_changed);
      }
      ("2026-12-29: and last of all the last item written once too often, as [{}, {}, {}] to [{}, {}, {}, {}], for an array whose last item has nothing wrong in one place to give, as an empty object has not");
      let one_more = list_copy(value);
      let last_again = list_last(value);
      list_add(one_more, last_again);
      list_add(variants, one_more);
    }
    if (equal(size, 1)) {
      ("an array of one item: the item left off, or written twice");
      list_add(variants, []);
      let first = list_first(value);
      let first2 = list_first(value);
      let item_twice = [first, first2];
      list_add(variants, item_twice);
    }
    return variants;
  }
  let left = app_learn_js_value_kind(value);
  if (equal(left, "object")) {
    ("an object: each of its properties left off in turn, the mix-up of reading the note before the line that set it");
    let names = properties_get(value);
    for (let name_left_off of names) {
      let fewer = {};
      for (let name_kept of names) {
        if (not_equal(name_kept, name_left_off)) {
          let value3 = property_get(value, name_kept);
          property_set(fewer, name_kept, value3);
        }
      }
      list_add(variants, fewer);
    }
    ("and each property's value made wrong in one place itself, as { love: 3 } to { love: 2 }, so an object of one property has more than the empty one to stand beside it");
    for (let name_changed of names) {
      let property_value = property_get(value, name_changed);
      let changes = app_learn_js_decoys_one_place(property_value);
      for (let change of changes) {
        let changed = {};
        for (let name_copied of names) {
          let value4 = property_get(value, name_copied);
          property_set(changed, name_copied, value4);
        }
        property_set(changed, name_changed, change);
        list_add(variants, changed);
      }
    }
    return variants;
  }
  if (text_is(value)) {
    let fruits = fruits_of_the_spirit();
    if (list_includes(fruits, value)) {
      for (let fruit of fruits) {
        if (not_equal(fruit, value)) {
          list_add(variants, fruit);
        }
      }
      return variants;
    }
    let size2 = text_size(value);
    if (less_than(1, size2)) {
      let count2 = subtract(size2, 1);
      let item3 = text_take(value, count2);
      list_add(variants, item3);
      let item4 = text_skip(value, 1);
      list_add(variants, item4);
      let s = text_take(value, 2);
      let swapped = text_skip(s, 1) + text_take(value, 1) + text_skip(value, 2);
      list_add(variants, swapped);
    }
    ("2026-12-24: a single letter is offered its other case, the one change a letter can have that a learner would choose by mistake");
    if (equal(size2, 1)) {
      let upper = text_upper_to(value);
      let lower = text_lower_to(value);
      if (not_equal(upper, value)) {
        list_add(variants, upper);
      }
      if (not_equal(lower, value)) {
        list_add(variants, lower);
      }
      ('2026-12-24, after " ".toLowerCase() was asked with no wrong choice at all: a character with no other case, a space or a mark or a digit, is offered itself left off, the empty text, as longer text is offered its last letter left off. Not picked: the empty text for a letter too, which already has its other case and so does not need a choice this far from it');
      if (list_empty_is(variants)) {
        list_add(variants, "");
      }
    }
    return variants;
  }
  return variants;
}
