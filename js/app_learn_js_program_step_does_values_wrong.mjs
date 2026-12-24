import { list_includes } from "./list_includes.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_copy } from "./list_copy.mjs";
import { list_add } from "./list_add.mjs";
import { properties_get } from "./properties_get.mjs";
import { property_get } from "./property_get.mjs";
import { list_all } from "./list_all.mjs";
import { list_map } from "./list_map.mjs";
import { list_filter } from "./list_filter.mjs";
import { json_equal } from "./json_equal.mjs";
import { list_concat } from "./list_concat.mjs";
import { list_any } from "./list_any.mjs";
import { equal } from "./equal.mjs";
import { multiply } from "./multiply.mjs";
import { not_equal } from "./not_equal.mjs";
import { not } from "./not.mjs";
export function app_learn_js_program_step_does_values_wrong(
  method,
  array,
  fn_code,
  right,
) {
  arguments_assert(arguments, 4);
  ("the function handed it is named rather than called, and what it gives back is handed in, because the function is the program's own, run by the trace, and calling it from here does not answer as it does there");
  ("2026-12-24, at the human's asking: what a.map(f) or a.filter(f) gives back is offered wrong arrays, each a mistake a learner makes - the array left as it was, for map the items run through another of the number functions, for filter the items it leaves out - rather than the function handed it, which is not an array at all");
  let wrongs = [];
  let item2 = list_copy(array);
  list_add(wrongs, item2);
  if (equal(method, "map")) {
    let others = {
      double: function lambda(n) {
        let p = multiply(n, 2);
        return p;
      },
      triple: function lambda2(n) {
        let p2 = multiply(n, 3);
        return p2;
      },
      add_1: function lambda3(n) {
        let r = n + 1;
        return r;
      },
    };
    for (let other_name of properties_get(others)) {
      if (not_equal(other_name, fn_code)) {
        let other = property_get(others, other_name);
        function lambda4(item) {
          let eq = equal(typeof item, "number");
          return eq;
        }
        let numbers_is = list_all(array, lambda4);
        if (numbers_is) {
          let item3 = list_map(array, other);
          list_add(wrongs, item3);
        }
      }
    }
  }
  if (equal(method, "filter")) {
    function lambda5(item) {
      let b = list_includes(right, item);
      let n2 = not(b);
      return n2;
    }
    let left_out = list_filter(array, lambda5);
    list_add(wrongs, left_out);
  }
  ("a wrong array that came out the same as the right one, or as another wrong one, is offered once or not at all, so no two buttons say the same");
  let kept = [];
  for (let wrong of wrongs) {
    function lambda6(other) {
      let eq2 = json_equal(other, wrong);
      return eq2;
    }
    let list = list_concat(kept, [right]);
    let seen = list_any(list, lambda6);
    if (not(seen)) {
      list_add(kept, wrong);
    }
  }
  return kept;
}
