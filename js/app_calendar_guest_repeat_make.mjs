import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_clear } from "./html_clear.mjs";
import { app_shared_field_title } from "./app_shared_field_title.mjs";
import { app_calendar_guest_repeat_words } from "./app_calendar_guest_repeat_words.mjs";
import { app_calendar_guest_repeat_cards } from "./app_calendar_guest_repeat_cards.mjs";
import { equal } from "./equal.mjs";
import { app_shared_choice_cards } from "./app_shared_choice_cards.mjs";
export function app_calendar_guest_repeat_make(final_area, chosen_get) {
  arguments_assert(arguments, 2);
  ("The How often field, in final_area. Answers {draw, weekly_get, weekly_reset}. chosen_get and not the chosen time, since the guest picks it after this is made.");
  ("weekly_chosen is false until the reader picks the every-week card; picking a new time puts it back to once, since the every-week card may be shut at the new time.");
  let weekly_chosen = false;
  let weekly_row = app_shared_field(final_area);
  function draw(day, time) {
    html_clear(weekly_row);
    app_shared_field_title(weekly_row, "How often");
    let chosen = chosen_get();
    let words = app_calendar_guest_repeat_words(day, time, chosen);
    let cards = app_calendar_guest_repeat_cards(day, time, words);
    function repeat_choose(k) {
      weekly_chosen = equal(k, "weekly");
      draw(day, time);
    }
    app_shared_choice_cards(
      weekly_row,
      cards,
      weekly_chosen ? "weekly" : "once",
      repeat_choose,
    );
  }
  function weekly_get() {
    return weekly_chosen;
  }
  function weekly_reset() {
    weekly_chosen = false;
  }
  let r = {
    draw,
    weekly_get,
    weekly_reset,
  };
  return r;
}
