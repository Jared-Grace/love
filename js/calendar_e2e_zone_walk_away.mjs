import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { calendar_meetings_in_days } from "./calendar_meetings_in_days.mjs";
import { list_map } from "./list_map.mjs";
import { date_local_iso } from "./date_local_iso.mjs";
export async function calendar_e2e_zone_walk_away(
  host,
  check,
  once_slot,
  once_id,
  weekly_id,
) {
  arguments_assert(arguments, 5);
  ("The away half of ",
    fn_name("calendar_e2e_zone_walk"),
    ": the host's own meetings, put through ",
    fn_name("calendar_meetings_in_days"),
    " as the away warning does. An away time with no end starting on the one-time meeting's day lists both meetings; one starting the day after lists only the weekly one.");
  let upcoming = await calendar_e2e_test_ask(
    "GET",
    "upcoming",
    {},
    host.host_key,
  );
  check(
    "host_meetings_answer",
    equal(upcoming.status, 200) && upcoming.body.ok,
    upcoming,
  );
  function ids_from(day) {
    let listed = calendar_meetings_in_days(upcoming.body.meetings, day, null);
    function lambda(m) {
      let r2 = m.id;
      return r2;
    }
    let r = list_map(listed, lambda).sort().join(",");
    return r;
  }
  let away_day = date_local_iso(new Date(once_slot.start_utc));
  let day_after = date_local_iso(
    new Date(Date.parse(once_slot.start_utc) + 86400000),
  );
  let both = [once_id, weekly_id].sort().join(",");
  let listed = ids_from(away_day);
  let eq = equal(listed, both);
  check("away_lists_both", eq, {
    away_day,
    listed,
    both,
  });
  let later = ids_from(day_after);
  let eq2 = equal(later, weekly_id);
  check("away_after_lists_weekly_only", eq2, {
    day_after,
    later,
    weekly_id,
  });
}
