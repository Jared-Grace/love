import { arguments_assert } from "./arguments_assert.mjs";
import { date_today_iso } from "./date_today_iso.mjs";
import { date_week_sunday } from "./date_week_sunday.mjs";
import { week_dates } from "./week_dates.mjs";
import { app_calendar_host_hours_list } from "./app_calendar_host_hours_list.mjs";
export function app_calendar_host_hours(area, key, settings) {
  arguments_assert(arguments, 3);
  ("The host's weekly free hours, as sets that each start on a date and run until the next one starts (human, 2026-12-11: \"available hours has an effective/starting date ... then date c, no available hours because travelling\"). One question per screen, like the busy times: the list of sets, a set's grid, or the date a new set starts.");
  ("Every set is saved under the day it starts, the set in force included, so changing hours never moves a date: a date is only ever one the host chose, or the default a host's first hours start on. A set still to come can be moved to another day; one already started cannot (human, 2026-12-11). A set with no hours closes every day from its date until the next set.");
  ("hours is what every screen of this step shares: where to draw, the session key, the settings it keeps up to date as saves land, today, the week the grid draws, and list_show, the way back to the list.");
  let today = date_today_iso();
  let sunday_iso = date_week_sunday(today);
  let hours = {
    area,
    key,
    settings,
    today,
    dates: week_dates(sunday_iso),
    list_show: null,
  };
  async function list_show() {
    await app_calendar_host_hours_list(hours);
  }
  hours.list_show = list_show;
  list_show();
}
