import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_shared_color_red } from "./app_shared_color_red.mjs";
export function app_calendar_host_busy_problem_line(field) {
  arguments_assert(arguments, 1);
  let line = html_div_text(field, "");
  html_style_assign(line, {
    color: app_shared_color_red(),
  });
  return line;
}
