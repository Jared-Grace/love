import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_screen_capped } from "./app_learn_js_screen_capped.mjs";
import { app_learn_js_lessons_fns_shown } from "./app_learn_js_lessons_fns_shown.mjs";
import { list_size } from "./list_size.mjs";
import { app_learn_js_lesson_number_shown } from "./app_learn_js_lesson_number_shown.mjs";
import { app_shared_input_whole_number } from "./app_shared_input_whole_number.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { text_to } from "./text_to.mjs";
import { html_p_text } from "./html_p_text.mjs";
import { emoji_check } from "./emoji_check.mjs";
import { text_combine } from "./text_combine.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { app_learn_js_lesson_place_from_shown_or_null } from "./app_learn_js_lesson_place_from_shown_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { app_learn_js_progress_first_complete_mark } from "./app_learn_js_progress_first_complete_mark.mjs";
import { app_shared_screen_set } from "./app_shared_screen_set.mjs";
import { app_learn_js_home } from "./app_learn_js_home.mjs";
import { app_shared_confirm } from "./app_shared_confirm.mjs";
import { app_learn_js_settings } from "./app_learn_js_settings.mjs";
export function app_learn_js_settings_complete_confirm(context) {
  "the screen that asks before calling every lesson and every review finished; saying yes goes straight back to the list, where the rows themselves are the whole answer and no message says it as plainly";
  arguments_assert(arguments, 1);
  let g = app_learn_js_screen_capped(context);
  ("2026-12-13, at the human's asking: a box for the number of the last lesson to mark, filled in with the number of the last lesson, so pressing yes without touching it marks everything as before, and a smaller number marks lessons 1 to that one and the reviews among them. A number no lesson wears - 666 and the like, or one past the end - is refused with a line saying so, and nothing is marked");
  let fns = app_learn_js_lessons_fns_shown();
  let total = list_size(fns);
  let last_shown = app_learn_js_lesson_number_shown(total);
  let input = app_shared_input_whole_number(g, "Mark lessons 1 to");
  let value = text_to(last_shown);
  html_value_set(input, value);
  let refusal = html_p_text(g, "");
  let check = emoji_check();
  let text_confirm = text_combine(
    check,
    " Yes, mark lessons and reviews complete",
  );
  async function on_confirm() {
    let typed = html_value_get(input);
    let count = app_learn_js_lesson_place_from_shown_or_null(typed);
    let invalid = null_is(count);
    if (invalid) {
      let t = text_to(last_shown);
      let refusal_text = text_combine_multiple([
        "There is no lesson ",
        typed,
        ". Please type a lesson number from 1 to ",
        t,
        ".",
      ]);
      html_text_set(refusal, refusal_text);
      return;
    }
    app_learn_js_progress_first_complete_mark(context, count);
    await app_shared_screen_set(context, app_learn_js_home);
  }
  app_shared_confirm(
    g,
    context,
    app_learn_js_settings,
    "Are you sure you want to mark these lessons and the reviews among them as complete? You can still open any of them you like.",
    text_confirm,
    on_confirm,
  );
}
