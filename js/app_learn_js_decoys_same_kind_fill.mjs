import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_value_kind } from "./app_learn_js_value_kind.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_any } from "./list_any.mjs";
import { list_add } from "./list_add.mjs";
import { each } from "./each.mjs";
import { app_learn_js_decoys_one_place } from "./app_learn_js_decoys_one_place.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_random_item } from "./list_random_item.mjs";
import { list_remove } from "./list_remove.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
export function app_learn_js_decoys_same_kind_fill(decoys, value) {
  arguments_assert(arguments, 2);
  ("2026-12-24, at the human's asking: every wrong choice handed in is kept, and then, while fewer than three of them are of value's own kind, one more wrong in one place only is added, picked at random so where the right one stands among the sorted buttons says nothing. A wrong choice reading the same as value, or as one already kept, is kept once or not at all, so no two buttons say the same");
  ("A choice of another kind is kept because it was handed in on purpose: the name written as text, as \"a\" beside a holding 7, is the mix-up of a name with its own spelling, and another name's value the mix-up of one name with another - both the human's, 2026-10-15. What a look alone rules out is only a question with nothing else on it, so the fill makes sure there is something else. Measured 2026-12-24 over every step lesson: 926 questions offered fewer than two wrong choices, and many more had no wrong choice of the right kind");
  ('Not picked: keeping only the choices of value\'s own kind, tried the same day, which took "a" off 869 questions and so dropped the very mix-up the early lessons ask about; the human saw it and asked for it back');
  let wanted = 3;
  let kind = app_learn_js_value_kind(value);
  let kept = [];
  let same_count = 0;
  function offered_is(decoy) {
    function same_is(other) {
      let eq = json_equal(other, decoy);
      return eq;
    }
    let offered = list_concat(kept, [value]);
    let seen = list_any(offered, same_is);
    return seen;
  }
  function kept_add_if_new(decoy) {
    let b = offered_is(decoy);
    if (not(b)) {
      list_add(kept, decoy);
      let left = app_learn_js_value_kind(decoy);
      if (equal(left, kind)) {
        same_count++;
      }
    }
  }
  each(decoys, kept_add_if_new);
  let variants = app_learn_js_decoys_one_place(value);
  while (less_than(same_count, wanted) && list_empty_not_is(variants)) {
    let picked = list_random_item(variants);
    list_remove(variants, picked);
    kept_add_if_new(picked);
  }
  return kept;
}
