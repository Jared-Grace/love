import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { each } from "./each.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_calendar_guest_chosen_line_set } from "./app_calendar_guest_chosen_line_set.mjs";
import { app_calendar_guest_back_draw } from "./app_calendar_guest_back_draw.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_pick_screen_start(pick, words, back) {
  arguments_assert(arguments, 3);
  ("Starts one screen of picking a time: forgets the time chosen, clears the list, says words, and draws Back to back - or, with back null, to where the guest came from before the first screen. pick is the record ",
    fn_name("app_calendar_guest_times_start"),
    " makes.");
  pick.final.chosen_clear();
  each([pick.list, pick.back_box], html_clear);
  app_calendar_guest_chosen_line_set(pick.chosen_line, words, false);
  app_calendar_guest_back_draw(
    pick.back_box,
    equal(back, null) ? pick.times_back : back,
  );
}
