import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_bible_read_selection_last } from "./app_shared_bible_read_selection_last.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { html_display_none_or_block } from "./html_display_none_or_block.mjs";
import { list_multiple_is } from "./list_multiple_is.mjs";
import { html_display_none_or_inline } from "./html_display_none_or_inline.mjs";
export function app_shared_bible_read_verse_row_show(
  update,
  verse_numbers_chosen,
  verse_number_v,
  actions,
  verse_buttons,
  clear_button,
) {
  arguments_assert(arguments, 6);
  update();
  let right = app_shared_bible_read_selection_last(verse_numbers_chosen);
  let is_last = equal(verse_number_v, right);
  let hidden = not(is_last);
  html_display_none_or_block(hidden, actions);
  let b = list_multiple_is(verse_numbers_chosen);
  let single = is_last && not(b);
  let hidden2 = not(single);
  ("inline, so the buttons after it - the app's own, like the switch to this verse - stay on its line rather than dropping below it.");
  html_display_none_or_inline(verse_buttons, hidden2);
  let several = is_last && b;
  let hidden3 = not(several);
  html_display_none_or_inline(clear_button, hidden3);
}
