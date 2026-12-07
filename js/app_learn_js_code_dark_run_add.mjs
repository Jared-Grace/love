import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { html_span } from "./html_span.mjs";
import { html_text_code_breakable_add } from "./html_text_code_breakable_add.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_font_color_set } from "./html_font_color_set.mjs";
import { html_style_opacity } from "./html_style_opacity.mjs";
export function app_learn_js_code_dark_run_add(
  component,
  text,
  color,
  opacity,
) {
  arguments_assert(arguments, 4);
  ("one run of code added at the end of component, in the colour and opacity ",
    fn_name("app_learn_js_note_runs"),
    " gives it, breaking between tokens where a line is too wide");
  let span = html_span(component);
  html_text_code_breakable_add(span, text, html_span_text);
  html_font_color_set(span, color);
  html_style_opacity(span, opacity);
}
