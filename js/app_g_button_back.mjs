import { app_g_button_uncolored } from "./app_g_button_uncolored.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
export function app_g_button_back(overlay, lambda) {
  "the way back, dressed by the same function as the buttons it stands among, so it cannot come out a different size from them";
  let text = app_shared_button_back_text();
  app_g_button_uncolored(overlay, text, lambda);
}
