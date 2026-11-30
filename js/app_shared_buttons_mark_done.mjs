import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { equal } from "./equal.mjs";
import { list_includes } from "./list_includes.mjs";
import { app_shared_button_done_style_if } from "./app_shared_button_done_style_if.mjs";
import { each_index } from "./each_index.mjs";
export function app_shared_buttons_mark_done(
  buttons,
  items,
  done_items,
  current,
) {
  "Colour green every button in a row whose item is one of the finished ones. The buttons and their items are two lists in the same order, as for marking the current one, so this knows nothing about what the choices are.";
  arguments_assert(arguments, 4);
  function lambda(button, index) {
    let item = list_get(items, index);
    let is_current = equal(item, current);
    let is_done = list_includes(done_items, item);
    app_shared_button_done_style_if(is_done, is_current, button);
  }
  each_index(buttons, lambda);
}
