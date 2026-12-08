import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_busy_confirm_show(
  day,
  start_minute,
  end_minute,
  end_show,
  area,
  range_text,
  key,
  settings,
  list_show,
) {
  arguments_assert(arguments, 9);
  function back() {
    end_show(day, start_minute);
  }
  let field = app_calendar_host_busy_screen("Save this busy time?", back, area);
  let text3 = range_text(day, start_minute, end_minute);
  let chosen = html_div_text(field, text3);
  html_style_assign(chosen, {
    "font-size": "1.3em",
    "font-weight": "bold",
  });
  async function save() {
    async function busy_save() {
      let saved = await calendar_api_call(
        "POST",
        "dated_save",
        {
          day,
          start_minute,
          end_minute,
          open: false,
        },
        key,
      );
      if (not(saved.body.ok)) {
        let r10 = equal(saved.body.reason, "no_host")
          ? "Save your booking link name in About you first."
          : "Could not save. Try again.";
        return r10;
      }
      function other(d) {
        let r7 = not(equal(d.day, day) && equal(d.start_minute, start_minute));
        return r7;
      }
      settings.dated = settings.dated.filter(other).concat([
        {
          day,
          start_minute,
          end_minute,
          open: 0,
        },
      ]);
      let r11 = "Saved.";
      return r11;
    }
    let told = await app_shared_toast_saving(busy_save);
    if (equal(told, "Saved.")) {
      list_show();
    }
  }
  app_shared_button_green(field, "Save busy time", save);
}
