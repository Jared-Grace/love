import { arguments_assert } from "./arguments_assert.mjs";
import { function_is } from "./function_is.mjs";
import { js_value_code } from "./js_value_code.mjs";
import { text_size } from "./text_size.mjs";
import { greater_than } from "./greater_than.mjs";
export function app_learn_js_expression_value_long_is(value) {
  arguments_assert(arguments, 1);
  ('whether a value is too long to be written into a pressed line in place of the name holding it, so the line keeps the name: more than 32 characters as code, as ["goodness", "kindness", "patience"] is 36');
  ('2026-12-25, at the human\'s asking: if the array is written out small then substitute, otherwise it stays where it\'s declared. The human chose 32 over 20: ["love", "goodness", "kindness"] is 32 and is still written in. Not picked: the width of the screen, which differs between a phone and a computer, so one lesson would teach two different lines');
  ("A function is never written into a line at all, so it is not counted long here: a line holding one is asked whole before this is reached");
  if (function_is(value)) {
    return false;
  }
  let written = js_value_code(value);
  let size = text_size(written);
  let long = greater_than(size, 32);
  return long;
}
