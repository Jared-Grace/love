import { arguments_assert } from "./arguments_assert.mjs";
import { html_span } from "./html_span.mjs";
import { html_style_white_space } from "./html_style_white_space.mjs";
import { app_learn_js_program_function_hidden_glass } from "./app_learn_js_program_function_hidden_glass.mjs";
import { property_get } from "./property_get.mjs";
import { text_size } from "./text_size.mjs";
export function app_learn_js_program_function_hidden_glass_call(
  parent,
  lines,
  hidden_function,
  functions_hidden,
  write,
) {
  arguments_assert(arguments, 5);
  ("A glass and the name of the function it opens, drawn together so a line too wide for its room never wraps between them - write draws the name the way the rest of the line is drawn. Answers how many characters of the line it drew, so the caller carries on after the name.");
  ("2026-12-07, at the human's asking: seen on fn_last_two_sum, where the glass ended one line and digit_second_last began the next, and the glass then read as belonging to the plus before it. Not picked: keeping the whole line from wrapping, which would make a long line run off a phone's screen");
  let pair = html_span(parent);
  html_style_white_space(pair, "nowrap");
  app_learn_js_program_function_hidden_glass(
    pair,
    lines,
    hidden_function,
    functions_hidden,
  );
  let name = property_get(hidden_function, "name");
  write(pair, name);
  let size = text_size(name);
  return size;
}
