import { arguments_assert } from "./arguments_assert.mjs";
import { week_calendar_day } from "./week_calendar_day.mjs";
import { property_get } from "./property_get.mjs";
import { each } from "./each.mjs";
import { week_calendar_paint } from "./week_calendar_paint.mjs";
import { week_calendar_slot_row } from "./week_calendar_slot_row.mjs";
export function week_calendar_slot({
  initial_ranges,
  parent,
  dates,
  weekly,
  slots,
  paint_record,
  summary_line,
  cell_pressed,
}) {
  arguments_assert(arguments, 1);
  let ranges = initial_ranges;
  let anchor = null;
  let r = week_calendar_day({
    parent,
    days: dates,
    weekly,
  });
  let grid = property_get(r, "grid");
  let summary = property_get(r, "summary");
  let records = property_get(r, "records");
  ("the rows are drawn here, after the frame is handed back, and not inside it: drawing one reads grid and records, which are not set until the frame returns.");
  each(slots, slot_row);
  week_calendar_paint(records, paint_record, summary, ranges, summary_line);
  function slot_row(slot) {
    let r2 = week_calendar_slot_row(slot, grid, cell_pressed, records, dates);
    return r2;
  }
  let r3 = {
    ranges,
    anchor,
    summary,
    records,
  };
  return r3;
}
