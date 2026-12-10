import { arguments_assert } from "./arguments_assert.mjs";
import { text_split } from "./text_split.mjs";
import { app_learn_js_call_args_named } from "./app_learn_js_call_args_named.mjs";
import { list_join } from "./list_join.mjs";
import { subtract } from "./subtract.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { equal } from "./equal.mjs";
export function app_learn_js_call_inputs_parts(called, params, args) {
  arguments_assert(arguments, 3);
  ("The line saying what each input of a call is, as parts whose odd places are code: In biggest_3(4, 9, 2) the input a is 4, b is 9 and c is 2. params is the function's parameters as declared, a, b, c; args are the call's arguments as code. Inputs are joined by a comma, the last one by and.");
  ("2026-12-07, at the human's asking: written once from what the lesson already declares, where sixteen lessons had typed the same line by hand. Not picked: a dictionary of names and values passed in, which would type each name a second time");
  let names = text_split(params, ", ");
  let args_call = app_learn_js_call_args_named(params, args);
  let call = called + "(" + list_join(args_call, ", ") + ")";
  let parts = ["In ", call, " the input "];
  let last = subtract(names.length, 1);
  for (let index = 0; less_than_equal(index, last); index++) {
    if (greater_than(index, 0)) {
      if (equal(index, last)) {
        parts.push(" and ");
      } else {
        parts.push(", ");
      }
    }
    parts.push(names[index], " is ", args[index]);
  }
  return parts;
}
