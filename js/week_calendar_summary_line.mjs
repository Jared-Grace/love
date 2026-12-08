import { arguments_assert } from "./arguments_assert.mjs";
import { week_range_label } from "./week_range_label.mjs";
import { week_range_label_weekly } from "./week_range_label_weekly.mjs";
import { app_shared_text_body } from "./app_shared_text_body.mjs";
export function week_calendar_summary_line(span, weekly, summary) {
  arguments_assert(arguments, 3);
  let text = week_range_label(span);
  if (weekly) {
    text = week_range_label_weekly(span);
  }
  app_shared_text_body(summary, text);
}
