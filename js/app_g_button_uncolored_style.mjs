import { app_shared_button_uncolored_background_color } from "./app_shared_button_uncolored_background_color.mjs";
import { app_shared_game_button_background_translucent } from "./app_shared_game_button_background_translucent.mjs";
import { html_font_color_set } from "./html_font_color_set.mjs";
import { html_style_line_height } from "./html_style_line_height.mjs";
export function app_g_button_uncolored_style(component) {
  let base_color = app_shared_button_uncolored_background_color();
  app_shared_game_button_background_translucent(component, base_color, "dd");
  html_font_color_set(component, "black");
  ("the height of a line is SAID rather than left to the browser, because left alone it grows to fit whichever font drew the picture at the front of the words - and one picture drawn by another font made its button ten pixels taller than the rest");
  html_style_line_height(component, "1.2");
}
