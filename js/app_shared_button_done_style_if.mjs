import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_color_green_deep } from "./app_shared_color_green_deep.mjs";
import { app_shared_color_green_light } from "./app_shared_color_green_light.mjs";
import { html_style_background_color_set } from "./html_style_background_color_set.mjs";
export function app_shared_button_done_style_if(is_done, is_current, button) {
  "Colour one choice green when it is finished - a passage with a recording, a chapter or book whose passages all have one. One pair of greens for every level, so finished reads the same wherever it is met; the light green is the one already used as the background of a finished row, and the text stays black on it.";
  "THE ONE BEING LOOKED AT NOW IS A DEEP GREEN WHEN FINISHED, and stays the selected blue when not (human 2026-12-01: green shows complete, blue incomplete). Deep rather than light so it still stands out from its finished neighbours as the one you are on; and the deep green already made for white words to be read on, the same white the selected blue carries, so nothing else about the button changes. REJECTED: the selected blue always winning (what this replaced) - the one you were on never said whether it was done.";
  arguments_assert(arguments, 3);
  if (is_done) {
    let color = is_current
      ? app_shared_color_green_deep()
      : app_shared_color_green_light();
    html_style_background_color_set(button, color);
  }
}
