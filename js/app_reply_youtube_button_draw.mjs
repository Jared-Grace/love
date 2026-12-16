import { arguments_assert } from "./arguments_assert.mjs";
import { property_set } from "./property_set.mjs";
import { property_get_invoke } from "./property_get_invoke.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
export function app_reply_youtube_button_draw(
  top,
  testament_held,
  languages_show_held,
  update,
  jewish,
  text,
) {
  "One YouTube reply button: a press chooses the testament given, leaves the line naming the languages off the end, and picks two passages - which also copies the reply, since picking passages always copies.";
  arguments_assert(arguments, 6);
  async function on_click() {
    property_set(testament_held, "jewish", jewish);
    property_get_invoke(testament_held, "mark");
    property_set(languages_show_held, "languages_show", false);
    property_get_invoke(languages_show_held, "mark");
    await update(2);
  }
  app_shared_button(top, text, on_click);
}
