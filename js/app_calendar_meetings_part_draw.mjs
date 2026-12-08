import { arguments_assert } from "./arguments_assert.mjs";
import { greater_than } from "./greater_than.mjs";
import { html_span_text } from "./html_span_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_calendar_meetings_part_draw(text, index, when_line) {
  arguments_assert(arguments, 3);
  if (greater_than(index, 0)) {
    html_span_text(when_line, ", ");
  }
  let bold_part = html_span_text(when_line, text);
  html_style_assign(bold_part, {
    "font-weight": "bold",
  });
}
