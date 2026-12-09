import { arguments_assert } from "./arguments_assert.mjs";
import { app_calendar_host_busy_screen } from "./app_calendar_host_busy_screen.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { calendar_busy_rows } from "./calendar_busy_rows.mjs";
import { app_calendar_host_busy_row_save } from "./app_calendar_host_busy_row_save.mjs";
import { app_shared_toast_saving } from "./app_shared_toast_saving.mjs";
import { equal } from "./equal.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_host_busy_confirm_show({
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
}) {
  arguments_assert(arguments, 1);
  function back() {
    end_show(day, start_minute, end_day);
  }
  let field = app_calendar_host_busy_screen("Save this busy time?", back, area);
  let text = range_text(day, start_minute, end_day, end_minute);
  let chosen = html_div_text(field, text);
  html_style_assign(chosen, {
    "font-size": "1.3em",
    "font-weight": "bold",
  });
  async function save() {
    async function busy_save() {
      "One row per day, saved in order; the first that fails stops the rest and says why.";
      let rows = calendar_busy_rows(day, start_minute, end_day, end_minute);
      for (let row of rows) {
        let problem = await app_calendar_host_busy_row_save(row, key, settings);
        if (problem) {
          return problem;
        }
      }
      let r = "Saved.";
      return r;
    }
    let told = await app_shared_toast_saving(busy_save);
    if (equal(told, "Saved.")) {
      list_show();
    }
  }
  app_shared_button_green(field, "Save busy time", save);
}
