import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_value_kind } from "./app_learn_js_value_kind.mjs";
import { list_concat } from "./list_concat.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_any } from "./list_any.mjs";
import { list_add } from "./list_add.mjs";
import { list_take } from "./list_take.mjs";
import { list_size } from "./list_size.mjs";
import { list_skip } from "./list_skip.mjs";
import { equal } from "./equal.mjs";
import { subtract } from "./subtract.mjs";
export function app_learn_js_decoys_closest(decoys, value) {
  arguments_assert(arguments, 2);
  ("At most three of decoys, the wrong choices offered beside value: the human asked on 2026-12-29 for a limit after seeing seven buttons on one question; measured the same day, 16082 step-by-step questions showed seven or more choices, the most thirty-five, because a loop's counter offered every number it had held. Kept first: the wrong choices of value's own kind, in the order they were made, which puts each maker's likeliest mistake first - what another operator would give, a name's value one step before; then one of another kind, the mix-up of a name with its value; then the rest of value's own kind. Never fewer than two of value's own kind when there were two, never fewer than one choice when there was one, so no question this cuts becomes one ",
    fn_name("app_learn_js_decoys_short_is"),
    " calls short. A choice equal to value, or to a choice already kept, is dropped.");
  ("Not picked: cutting only the values a name held earlier to its last two - it leaves every other long list long. Not picked: keeping a number's nearest by distance, tried the same day - it kept 13 and 12 for 5 + 9 and dropped what minus or times would give, the mistakes the question is there to catch. Not picked: a limit of six - the human was looking at seven and asked for four buttons in all.");
  let count_max = 3;
  let kind = app_learn_js_value_kind(value);
  let same = [];
  let other = [];
  for (let decoy of decoys) {
    let a = list_concat(same, other);
    let seen = list_concat(a, [value]);
    function equal_decoy(item) {
      let e = json_equal(item, decoy);
      return e;
    }
    if (list_any(seen, equal_decoy)) {
      continue;
    }
    let left = app_learn_js_value_kind(decoy);
    if (equal(left, kind)) {
      list_add(same, decoy);
    } else {
      list_add(other, decoy);
    }
  }
  let list = list_take(other, 1);
  let other_count = list_size(list);
  let same_count = subtract(count_max, other_count);
  let kept = list_take(same, same_count);
  let b = list_skip(same, same_count);
  let rest = list_concat(other, b);
  let right = list_size(kept);
  let room = subtract(count_max, right);
  let b2 = list_take(rest, room);
  let r = list_concat(kept, b2);
  return r;
}
