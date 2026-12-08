import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { not_equal } from "./not_equal.mjs";
import { app_shared_button_back_text } from "./app_shared_button_back_text.mjs";
import { app_shared_button_uncolored } from "./app_shared_button_uncolored.mjs";
import { app_shared_field_title } from "./app_shared_field_title.mjs";
export function app_calendar_host_busy_screen(title, back, area) {
  arguments_assert(arguments, 3);
  html_clear(area);
  let field = app_shared_field(area);
  if (not_equal(back, null)) {
    let text = app_shared_button_back_text();
    app_shared_button_uncolored(field, text, back);
  }
  app_shared_field_title(field, title);
  return field;
}
