import { multiply } from "./multiply.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { calendar_e2e_zone_walk_book } from "./calendar_e2e_zone_walk_book.mjs";
export async function calendar_e2e_host_hours_walk_setup(host, check, keys) {
  arguments_assert(arguments, 3);
  ("Sets the test server up for ",
    fn_name("calendar_e2e_host_hours_walk"),
    ": a guest books one hour at least three days ahead, then the host saves a set with no hours starting the day before it and a set with hours starting three days after it. Answers {away_day, back_day}.");
  ("The away set starts a day early so the meeting falls inside it in whatever zone the browser reads days in, and both sets start after today so each is one that can still be moved.");
  let free = await calendar_e2e_test_ask(
    "GET",
    "free",
    {
      host: host.slug,
    },
    null,
  );
  let eq = equal(free.status, 200);
  check("free_answers", eq, free);
  let today = new Date().toISOString().slice(0, 10);
  function shifted(day, days) {
    let r = new Date(Date.parse(day + "T00:00:00Z") + multiply(days, 86400000))
      .toISOString()
      .slice(0, 10);
    return r;
  }
  function lambda(s) {
    let r3 = not(s.soon) && greater_than_equal(s.day, shifted(today, 3));
    return r3;
  }
  let slot = free.body.slots.find(lambda);
  let b = equal(slot, undefined);
  let n = not(b);
  check("free_open_later", n, {
    slots: free.body.slots.length,
  });
  await calendar_e2e_zone_walk_book(
    host,
    check,
    keys,
    slot,
    false,
    "15550000005",
  );
  let away_day = shifted(slot.day, -1);
  let back_day = shifted(slot.day, 3);
  async function save(from_day, openings) {
    let saved = await calendar_e2e_test_ask(
      "POST",
      "schedule_save",
      {
        from_day,
        openings,
      },
      host.host_key,
    );
    check(
      "host_saves_" + from_day,
      equal(saved.status, 200) && saved.body.ok,
      saved,
    );
  }
  await save(away_day, []);
  await save(back_day, [
    {
      weekday: 1,
      start_minute: 540,
      end_minute: 600,
    },
  ]);
  let r2 = {
    away_day,
    back_day,
  };
  return r2;
}
