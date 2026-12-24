import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_value_kind } from "./app_learn_js_value_kind.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_add } from "./list_add.mjs";
import { list_size } from "./list_size.mjs";
import { list_is } from "./list_is.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { list_includes } from "./list_includes.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export function app_learn_js_decoys_short_is(value, decoys) {
  arguments_assert(arguments, 2);
  ("whether the wrong choices offered beside value are too few to ask anything: fewer than two of value's own kind - an array against arrays, a number against numbers, text against text. Choices of another kind may stand beside them, as the name written as text does on purpose, and are not counted");
  ("Allowed fewer: true and false, which have only each other; and a function, since a function made up would be one the program never declares, so one wrong choice of any kind is enough; and undefined and the empty array, for the same reason: there is no other undefined, and an array with an item in it would hold an item nothing in the program wrote");
  let value_kind = app_learn_js_value_kind(value);
  let wrongs = [];
  let kind_other = [];
  for (let decoy of decoys) {
    let b = json_equal(decoy, value);
    if (not(b)) {
      list_add(wrongs, decoy);
      let left = app_learn_js_value_kind(decoy);
      if (not_equal(left, value_kind)) {
        list_add(kind_other, decoy);
      }
    }
  }
  let left2 = list_size(wrongs);
  let right = list_size(kind_other);
  let same_count = subtract(left2, right);
  let short_is = less_than(same_count, 2);
  if (equal(value_kind, "boolean")) {
    short_is = less_than(same_count, 1);
  }
  let empty_array_is = list_is(value) && list_empty_is(value);
  let made_up_none = list_includes(["function", "undefined"], value_kind);
  if (made_up_none || empty_array_is) {
    short_is = less_than(left2, 1);
  }
  return short_is;
}
