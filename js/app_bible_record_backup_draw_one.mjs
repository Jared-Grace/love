import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_backup_state } from "./app_bible_record_backup_state.mjs";
import { property_get } from "./property_get.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { app_shared_button_disabled_set } from "./app_shared_button_disabled_set.mjs";
import { app_shared_color_green } from "./app_shared_color_green.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_bible_record_backup_draw_one(button) {
  "Draws the backup's state on one Back up button: its words, faded while a backup runs, and a thin bar along its bottom edge filled as far as the video going up now has been sent (human 2026-12-02).";
  arguments_assert(arguments, 1);
  let state = app_bible_record_backup_state();
  let running = property_get(state, "running");
  let text = property_get(state, "said");
  html_text_set(button, text);
  app_shared_button_disabled_set(button, running);
  let percent = property_get(state, "percent");
  let bar = app_shared_color_green();
  let image = "none";
  if (running) {
    image = text_combine_multiple(["linear-gradient(", bar, ", ", bar, ")"]);
  }
  let v = String(percent);
  html_style_assign(button, {
    "background-image": image,
    "background-repeat": "no-repeat",
    "background-position": "left bottom",
    "background-size": text_combine_multiple([v, "% 4px"]),
  });
}
