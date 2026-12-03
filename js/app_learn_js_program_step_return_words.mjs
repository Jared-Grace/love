import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { js_value_code } from "./js_value_code.mjs";
export function app_learn_js_program_step_return_words(action) {
  arguments_assert(arguments, 1);
  ("what a return is called on its button in the step-through: the value it gives back, and that it goes to the call. One function so the step-through, its guide and Show me the answer say the same thing");
  let value = property_get(action, "value");
  let r = "Return " + js_value_code(value) + " to the call";
  return r;
}
