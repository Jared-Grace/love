import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_value_kind } from "./app_learn_js_value_kind.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_any } from "./list_any.mjs";
import { list_add } from "./list_add.mjs";
import { each } from "./each.mjs";
import { app_learn_js_decoys_one_place } from "./app_learn_js_decoys_one_place.mjs";
import { list_size } from "./list_size.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_random_item } from "./list_random_item.mjs";
import { list_remove } from "./list_remove.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
export function app_learn_js_decoys_same_kind_fill(decoys, value) {
  arguments_assert(arguments, 2);
  ("2026-12-24, at the human's asking: the wrong choices for value, kept only where they are of value's own kind, and then, while fewer than three are left, one more wrong in one place only, picked at random so where the right one stands among the sorted buttons says nothing. A wrong choice reading the same as value, or as one already kept, is kept once or not at all, so no two buttons say the same");
  ("The 2026-11-10 rule taken further: it counted only numbers as wrong choices for a number, since text or an array offered for one can be ruled out without reading the step. Measured 2026-12-24 over every step lesson: 2108 questions offered a wrong choice of another kind, and 926 fewer than two wrong choices");
  ('Not picked: dropping only the choices of another kind and leaving the rest short, which left a = "goodness" with "a" as its one wrong choice');
  let wanted = 3;
  let kind = app_learn_js_value_kind(value);
  let kept = [];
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
    let left = app_learn_js_value_kind(decoy);
    let kind_same = equal(left, kind);
    if (kind_same && not(offered_is(decoy))) {
      list_add(kept, decoy);
    }
  }
  each(decoys, kept_add_if_new);
  let variants = app_learn_js_decoys_one_place(value);
  while (less_than(list_size(kept), wanted) && list_empty_not_is(variants)) {
    let picked = list_random_item(variants);
    list_remove(variants, picked);
    kept_add_if_new(picked);
  }
  ("where even then fewer than two are left - a function, an object, undefined, which nothing is made up for - the wrong choices of another kind come back, in the order they were handed, until there are two, so a question is never left with fewer choices than it had before. Not picked: a question with one button, as f = double was left by the kind alone, which asks nothing");
  let others = [];
  for (let decoy of decoys) {
    let left2 = app_learn_js_value_kind(decoy);
    let other_kind_is = not_equal(left2, kind);
    if (other_kind_is) {
      list_add(others, decoy);
    }
  }
  for (let other_decoy of others) {
    let a = list_size(kept);
    if (less_than(a, 2) && not(offered_is(other_decoy))) {
      list_add(kept, other_decoy);
    }
  }
  return kept;
}
