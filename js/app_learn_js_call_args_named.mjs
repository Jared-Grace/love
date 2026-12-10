import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { text_split } from "./text_split.mjs";
import { text_starts_with } from "./text_starts_with.mjs";
export function app_learn_js_call_args_named(params, args) {
  arguments_assert(arguments, 2);
  ("A call's arguments as its line writes them: an argument written as an object is named as its parameter, since the program keeps it in a let of that name first, so the call line fits a phone; any other argument stays as written. params is the function's parameters as declared, from, to; args are the arguments as code.");
  ("2026-12-10: written once for the program and the line explaining its inputs, which both write the call. Found when grid_steps({ row: 1, col: 2 }, { row: 4, col: 7 }) in the explaining line ran past the right edge after the program had been fixed.");
  let names = text_split(params, ", ");
  let named = [];
  for (let index = 0; less_than(index, args.length); index++) {
    let arg = args[index];
    if (text_starts_with(arg, "{")) {
      named.push(names[index]);
    } else {
      named.push(arg);
    }
  }
  return named;
}
