import { arguments_assert } from "./arguments_assert.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_style_control } from "./app_shared_style_control.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_shared_color_yellow_tint } from "./app_shared_color_yellow_tint.mjs";
export function app_calendar_guest_proof_waiting_warning_draw(
  words,
  size,
  screen,
) {
  arguments_assert(arguments, 3);
  let warning = html_div_text(screen, "⚠️ " + words);
  app_shared_style_control(warning);
  html_style_assign(warning, {
    "box-sizing": "border-box",
    "background-color": app_shared_color_yellow_tint(),
    "font-weight": "bold",
    "text-align": "center",
    "font-size": size,
  });
}
