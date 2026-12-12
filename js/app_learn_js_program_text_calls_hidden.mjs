import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { property_get } from "./property_get.mjs";
import { text_index_of_from_try } from "./text_index_of_from_try.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { subtract } from "./subtract.mjs";
import { equal } from "./equal.mjs";
import { text_slice } from "./text_slice.mjs";
import { text_size } from "./text_size.mjs";
import { not } from "./not.mjs";
import { list_add } from "./list_add.mjs";
import { list_sort_number_property } from "./list_sort_number_property.mjs";
export function app_learn_js_program_text_calls_hidden(text, functions_hidden) {
  arguments_assert(arguments, 2);
  ("each call in text of a function taught before, as where it starts and which function it calls, in the order they stand; functions_hidden is as ",
    fn_name("app_learn_js_program_functions_hidden"),
    " gives it");
  ("A call is the name and its ( with no letter, digit, _, $ or . right before the name, so smaller( inside is_smaller( or x.smaller( is not taken for it");
  ("2026-12-12, at the human's asking: the name handed to another function, as compare in numbers.sort(compare) or double in map(items, double), is taken too, the name with a ) or , right after it, so a lesson whose only use of a function from before is handing it over still has a glass that opens it");
  let at = [];
  for (let hidden_function of functions_hidden) {
    let name = property_get(hidden_function, "name");
    let from = text_index_of_from_try(text, name, 0);
    while (greater_than_equal(from, 0)) {
      let from2 = subtract(from, 1);
      let before = equal(from, 0) ? "" : text_slice(text, from2, from);
      let b = /[A-Za-z0-9_$.]/.test(before);
      let to = from + text_size(name);
      let after = text_slice(text, to, to + 1);
      let used = equal(after, "(") || equal(after, ")") || equal(after, ",");
      if (not(b) && used) {
        list_add(at, {
          from,
          hidden_function,
        });
      }
      from = text_index_of_from_try(text, name, from + 1);
    }
  }
  list_sort_number_property(at, "from");
  return at;
}
