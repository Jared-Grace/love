import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_backup_state } from "./app_bible_record_backup_state.mjs";
import { property_get } from "./property_get.mjs";
import { list_filter } from "./list_filter.mjs";
import { html_connected_is } from "./html_connected_is.mjs";
import { property_set } from "./property_set.mjs";
import { each } from "./each.mjs";
import { app_bible_record_backup_draw_one } from "./app_bible_record_backup_draw_one.mjs";
export function app_bible_record_backup_draw() {
  "Draws the backup's state on every Back up button still on the page, so the progress shows on whichever passage is open (human 2026-12-02). Buttons a redraw has taken off the page are forgotten.";
  arguments_assert(arguments, 0);
  let state = app_bible_record_backup_state();
  let buttons = property_get(state, "buttons");
  let live = list_filter(buttons, html_connected_is);
  property_set(state, "buttons", live);
  each(live, app_bible_record_backup_draw_one);
}
