import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { calendar_day_text } from "./calendar_day_text.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { html_div } from "./html_div.mjs";
import { calendar_openings_to_ranges } from "./calendar_openings_to_ranges.mjs";
import { calendar_ranges_to_openings } from "./calendar_ranges_to_openings.mjs";
import { app_calendar_host_hours_save } from "./app_calendar_host_hours_save.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { week_calendar } from "./week_calendar.mjs";
export function app_calendar_host_hours_grid(hours, from_day, openings) {
  arguments_assert(arguments, 3);
  ("The weekly grid for the set starting on from_day, drawn from openings; each change saves the whole set at once under from_day. hours is as ",
    fn_name("app_calendar_host_hours"),
    " builds it.");
  let dates = hours.dates;
  let title = less_than_equal(from_day, hours.today)
    ? "Your hours now"
    : "Your hours from " + calendar_day_text(from_day);
  let field = app_calendar_host_busy_screen(title, hours.list_show, hours.area);
  let holder = html_div(field);
  let initial = calendar_openings_to_ranges(openings, dates);
  async function changed(ranges) {
    let openings_new = calendar_ranges_to_openings(ranges, dates);
    async function hours_save() {
      let r = await app_calendar_host_hours_save(hours, from_day, openings_new);
      return r;
    }
    await app_shared_toast_saving(hours_save);
  }
  week_calendar(holder, dates, initial, changed, true);
}
