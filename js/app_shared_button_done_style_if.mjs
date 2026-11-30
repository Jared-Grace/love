import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { app_shared_color_green_light } from "./app_shared_color_green_light.mjs";
import { html_style_background_color_set } from "./html_style_background_color_set.mjs";
export function app_shared_button_done_style_if(is_done, is_current, button) {
  "Colour one choice green when it is finished - a passage with a recording, a chapter or book whose passages all have one. One colour for every level, so finished reads the same wherever it is met; the light green is the one already used as the background of a finished row, and the text stays black on it.";
  "The one being looked at now keeps its selected colour even when it is finished. REJECTED: green winning - the reader would lose where they are, which the row shows nowhere else.";
  arguments_assert(arguments, 3);
  if (is_done && not(is_current)) {
    let color = app_shared_color_green_light();
    html_style_background_color_set(button, color);
  }
}
