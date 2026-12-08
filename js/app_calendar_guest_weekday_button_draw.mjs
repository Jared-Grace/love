import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_calendar_guest_weekday_button_draw(list, label, on_pick) {
  arguments_assert(arguments, 3);
  ("Weekday buttons are as wide as their word and sit side by side (human: thin, not wide), so all seven fit in a line or two.");
  let weekday_button = app_shared_button_uncolored(list, label, on_pick);
  html_style_assign(weekday_button, {
    width: "auto",
    "margin-right": "0.3em",
  });
}
