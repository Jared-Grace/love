import { arguments_assert } from "./arguments_assert.mjs";
import { list_size } from "./list_size.mjs";
import { list_copy } from "./list_copy.mjs";
import { subtract_1 } from "./subtract_1.mjs";
import { list_last } from "./list_last.mjs";
import { list_set } from "./list_set.mjs";
import { list_add } from "./list_add.mjs";
import { list_first } from "./list_first.mjs";
import { list_take } from "./list_take.mjs";
import { list_includes } from "./list_includes.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_empty_not_is } from "./list_empty_not_is.mjs";
import { list_skip } from "./list_skip.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_any } from "./list_any.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_does_values_wrong(
  method,
  array,
  right,
) {
  arguments_assert(arguments, 3);
  ("2026-12-24, at the human's asking: what a.map(f) or a.filter(f) gives back is offered wrong arrays that are each wrong in one place only, so none can be ruled out at a glance and every item has to be worked out - for map the last item or the first left as it was, or the last skipped; for filter one item it leaves out let in, or the first or the last it keeps skipped");
  ("Not picked: arrays wrong in every item, such as the items tripled when they are doubled, which the human found too easy to rule out; and the function handed it, which is not an array at all");
  let wrongs = [];
  let size = list_size(array);
  if (equal(method, "map")) {
    if (less_than(0, size)) {
      let last_undone = list_copy(right);
      let index = subtract_1(size);
      let value = list_last(array);
      list_set(last_undone, index, value);
      list_add(wrongs, last_undone);
      let first_undone = list_copy(right);
      let value2 = list_first(array);
      list_set(first_undone, 0, value2);
      list_add(wrongs, first_undone);
    }
    let n = list_size(right);
    let count = subtract_1(n);
    let last_skipped = list_take(right, count);
    list_add(wrongs, last_skipped);
  }
  if (equal(method, "filter")) {
    function left_out_is(item) {
      let kept_is = list_includes(right, item);
      let out = not(kept_is);
      return out;
    }
    let left_out = list_filter(array, left_out_is);
    if (list_empty_not_is(left_out)) {
      let let_in = list_first(left_out);
      function let_in_kept_is(item) {
        let either = list_includes(right, item) || equal(item, let_in);
        return either;
      }
      let one_more = list_filter(array, let_in_kept_is);
      list_add(wrongs, one_more);
    }
    let first_skipped = list_skip(right, 1);
    list_add(wrongs, first_skipped);
    let n2 = list_size(right);
    let count2 = subtract_1(n2);
    let last_skipped2 = list_take(right, count2);
    list_add(wrongs, last_skipped2);
  }
  ("a wrong array that came out the same as the right one, or as another wrong one, is offered once or not at all, so no two buttons say the same");
  let kept = [];
  for (let wrong of wrongs) {
    function same_is(other) {
      let eq = json_equal(other, wrong);
      return eq;
    }
    let offered = list_concat(kept, [right]);
    let seen = list_any(offered, same_is);
    if (not(seen)) {
      list_add(kept, wrong);
    }
  }
  return kept;
}
