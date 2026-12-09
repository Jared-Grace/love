import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_list_and_day } from "./app_calendar_host_busy_list_and_day.mjs";
import { property_get } from "./property_get.mjs";
import { app_calendar_host_busy_start_show } from "./app_calendar_host_busy_start_show.mjs";
import { app_calendar_host_busy_end_day_show } from "./app_calendar_host_busy_end_day_show.mjs";
import { app_calendar_host_busy_confirm_show } from "./app_calendar_host_busy_confirm_show.mjs";
import { app_calendar_host_busy_end_time_show } from "./app_calendar_host_busy_end_time_show.mjs";
export function app_calendar_host_busy_screens(
  area,
  today,
  settings,
  range_text,
  key,
) {
  arguments_assert(arguments, 5);
  let r = app_calendar_host_busy_list_and_day(
    area,
    today,
    settings,
    range_text,
    key,
    end_day_show,
  );
  let day_show = property_get(r, "day_show");
  let list_show = property_get(r, "list_show");
  function end_day_show(day, start_minute) {
    function back() {
      app_calendar_host_busy_start_show(day, day_show, area, end_day_show);
    }
    app_calendar_host_busy_end_day_show(
      day,
      start_minute,
      area,
      back,
      end_show,
    );
  }
  function end_show(day, start_minute, end_day) {
    function back() {
      end_day_show(day, start_minute);
    }
    function chosen(end_minute) {
      app_calendar_host_busy_confirm_show({
        day,
        start_minute,
        end_day,
        end_minute,
        end_show,
        area,
        range_text,
        key,
        settings,
        list_show,
      });
    }
    app_calendar_host_busy_end_time_show(
      day,
      start_minute,
      end_day,
      area,
      back,
      chosen,
    );
  }
  return list_show;
}
