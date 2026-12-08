import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_choice_cards_on_press(e, on, on_choose, key) {
  arguments_assert(arguments, 4);
  e.preventDefault();
  if (on) {
    return;
  }
  on_choose(key);
}
