import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { greater_than } from "./greater_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { less_than } from "./less_than.mjs";
export async function calendar_e2e_schedule_walk() {
  arguments_assert(arguments, 0);
  ('Walks free hours that start on a date, on the test server, and answers {ok, steps, failed} (human, 2026-12-11: "date a: in timezone b, here are available hours; then date c, no available hours because travelling"). The host saves a set with no hours from day c, then a set with one hour a day from the day after: the guest must be offered nothing on day c, only that hour after it, and the old hours again once both sets are removed.');
  ("A soon slot is the test Worker's extra time a few minutes ahead, outside every set of hours, so every check here reads only the slots that come from the host's hours.");
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let slug = host.slug;
  let host_key = host.host_key;
  let steps = [];
  let failed = null;
  function check(step, passed, said) {
    if (not(passed)) {
      failed = {
        step,
        said,
      };
      throw new Error(
        text_combine_multiple([
          fn_name("calendar_e2e_schedule_walk"),
          " stopped at ",
        ]) + step,
      );
    }
    steps.push(step);
  }
  function from_hours(s) {
    let r = not(s.soon);
    return r;
  }
  async function hours_slots() {
    let free = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      null,
    );
    let eq = equal(free.status, 200);
    check("free_answers", eq, free);
    let r2 = free.body.slots.filter(from_hours);
    return r2;
  }
  function day_after(day) {
    let r3 = new Date(Date.parse(day + "T00:00:00Z") + 86400000)
      .toISOString()
      .slice(0, 10);
    return r3;
  }
  async function schedule_save(from_day, openings) {
    let saved = await calendar_e2e_test_ask(
      "POST",
      "schedule_save",
      {
        from_day,
        openings,
      },
      host_key,
    );
    let r4 = equal(saved.status, 200) && saved.body.ok;
    return r4;
  }
  async function schedule_delete(from_day) {
    let removed = await calendar_e2e_test_ask(
      "POST",
      "schedule_delete",
      {
        from_day,
      },
      host_key,
    );
    let r5 = equal(removed.status, 200) && removed.body.ok;
    return r5;
  }
  try {
    let before = await hours_slots();
    let g = greater_than(before.length, 1);
    check("free_open", g, {
      slots: before.length,
    });
    let away_day = day_after(before[0].day);
    let back_day = day_after(away_day);
    function on_away(s) {
      let r6 = equal(s.day, away_day);
      return r6;
    }
    let v = before.some(on_away);
    check("away_day_open_before", v, {
      away_day,
    });
    let v2 = await schedule_save(away_day, []);
    check("host_saves_away", v2, away_day);
    let settings = await calendar_e2e_test_ask("GET", "settings", {}, host_key);
    function empty_away(s) {
      let r7 = equal(s.from_day, away_day) && equal(s.openings.length, 0);
      return r7;
    }
    check(
      "settings_lists_away",
      equal(settings.status, 200) &&
        settings.body.settings.schedules.some(empty_away),
      settings.body,
    );
    let away = await hours_slots();
    function from_away(s) {
      let r8 = greater_than_equal(s.day, away_day);
      return r8;
    }
    let b = away.some(from_away);
    let n = not(b);
    check("guest_offered_nothing_away", n, {
      away_day,
      slots: away.length,
    });
    let weekdays = [0, 1, 2, 3, 4, 5, 6];
    function nine(weekday) {
      let r9 = {
        weekday,
        start_minute: 540,
        end_minute: 600,
      };
      return r9;
    }
    let v3 = weekdays.map(nine);
    let v4 = await schedule_save(back_day, v3);
    check("host_saves_back", v4, back_day);
    let back = await hours_slots();
    function wrong_after(s) {
      let r10 =
        on_away(s) ||
        (greater_than_equal(s.day, back_day) &&
          (less_than(s.start_minute, 540) ||
            greater_than_equal(s.start_minute, 600)));
      return r10;
    }
    function on_back(s) {
      let r11 = equal(s.day, back_day);
      return r11;
    }
    let b2 = back.some(wrong_after);
    check("guest_offered_new_hours_only", not(b2) && back.some(on_back), {
      away_day,
      back_day,
      slots: back.length,
    });
    let v5 = await schedule_delete(back_day);
    check("host_removes_back", v5, back_day);
    let v6 = await schedule_delete(away_day);
    check("host_removes_away", v6, away_day);
    let after = await hours_slots();
    let v7 = after.some(on_away);
    check("guest_offered_old_hours_again", v7, {
      away_day,
      slots: after.length,
    });
  } catch (e) {
    if (not(failed)) {
      failed = {
        step: "thrown",
        said: String(e),
      };
    }
  }
  await calendar_e2e_test_hosts_remove();
  let ok = not(failed);
  let r12 = {
    ok,
    steps,
    failed,
  };
  return r12;
}
