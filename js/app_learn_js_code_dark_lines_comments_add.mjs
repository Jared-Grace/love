import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { app_learn_js_note_runs } from "./app_learn_js_note_runs.mjs";
import { html_span } from "./html_span.mjs";
import { html_text_code_breakable_add } from "./html_text_code_breakable_add.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_font_color_set } from "./html_font_color_set.mjs";
import { html_style_opacity } from "./html_style_opacity.mjs";
export function app_learn_js_code_dark_lines_comments_add(component, code) {
  arguments_assert(arguments, 2);
  ("code added at the end of what component already holds, with every note in it drawn dimmer and every name a note marks in its colour, as ",
    fn_name("app_learn_js_code_dark_lines_comments"),
    " draws a whole chip; split out 2026-12-07 so a program can be drawn a line at a time, with a magnifying glass before a line");
  let runs = app_learn_js_note_runs(code);
  for (let run of runs) {
    let span = html_span(component);
    html_text_code_breakable_add(span, run[0], html_span_text);
    html_font_color_set(span, run[1]);
    html_style_opacity(span, run[2]);
  }
}
