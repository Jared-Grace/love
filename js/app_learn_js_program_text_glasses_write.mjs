import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_program_text_calls_hidden } from "./app_learn_js_program_text_calls_hidden.mjs";
import { property_get } from "./property_get.mjs";
import { text_slice } from "./text_slice.mjs";
import { app_learn_js_program_function_hidden_glass_call } from "./app_learn_js_program_function_hidden_glass_call.mjs";
import { text_skip } from "./text_skip.mjs";
export function app_learn_js_program_text_glasses_write(
  parent,
  text,
  lines,
  functions_hidden,
  write,
) {
  arguments_assert(arguments, 5);
  ("text from a program written into parent by write, with a magnifying glass, as ",
    fn_name("app_learn_js_program_function_hidden_glass"),
    " draws one, right before each call in it of a function taught before, so a line calling two of them, or one twice, has a glass at each call. lines are the program's lines, which the glass opens the function's own lines from");
  ("2026-12-07, at the human's asking: the glass stands right before the name it opens, as return 🔍smaller(🔍smaller(a, b), c); and since it is written with the text, a call solved into its value takes its glass with it. Not picked: one glass for each function at the start of the line, built first the same day, which cannot say which call it opens");
  let at = app_learn_js_program_text_calls_hidden(text, functions_hidden);
  let written = 0;
  for (let call of at) {
    let from2 = property_get(call, "from");
    let sliced = text_slice(text, written, from2);
    write(parent, sliced);
    let hidden_function = property_get(call, "hidden_function");
    let size = app_learn_js_program_function_hidden_glass_call(
      parent,
      lines,
      hidden_function,
      functions_hidden,
      write,
    );
    written = from2 + size;
  }
  let skipped = text_skip(text, written);
  write(parent, skipped);
}
