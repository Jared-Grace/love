import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_guest_unavailable_show } from "./app_calendar_guest_unavailable_show.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
export function app_calendar_guest_weekday_closed_draw(list, label) {
  arguments_assert(arguments, 2);
  ('"right now" because a weekday comes again: it is only full or closed inside the next two weeks. It sits as narrow as its words, beside the weekday buttons.');
  let closed_line = app_calendar_guest_unavailable_show(
    list,
    label + "s are",
    " right now",
  );
  html_style_assign(closed_line, {
    display: "inline-block",
    width: "auto",
    "margin-right": "0.3em",
  });
}
