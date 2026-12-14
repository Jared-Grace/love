import { arguments_assert } from "./arguments_assert.mjs";
import { list_map } from "./list_map.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export async function calendar_meetings_kept_expect(
  world,
  at_iso,
  step,
  wanted,
) {
  arguments_assert(arguments, 4);
  ("Asks the calendar in world, at the moment at_iso, the three things a meeting must keep being and throws naming step if any is wrong. wanted is a list of [id, utc]: utc is when meeting id should next start, or null for a meeting that should be over or cancelled.");
  ("A meeting still on must be listed in the host's meetings with that next time, must be among the times the host's phone rings for, and that time must not be offered to anyone else. One that is off must be listed nowhere.");
  let listed = await world.ask("GET", "upcoming", {}, world.host_key, at_iso);
  let alarms = await world.ask(
    "GET",
    "alarms",
    {
      host: "h",
    },
    null,
    at_iso,
  );
  let free = await world.ask(
    "GET",
    "free",
    {
      host: "h",
    },
    world.guest_key,
    at_iso,
  );
  let next = {};
  for (let m of listed.body.meetings) {
    next[m.id] = Date.parse(m.next_utc);
  }
  function lambda(a) {
    let r2 = Date.parse(a.start_utc);
    return r2;
  }
  let rings = list_map(alarms.body.meetings, lambda);
  function lambda2(s) {
    let r3 = Date.parse(s.start_utc);
    return r3;
  }
  let offered = list_map(free.body.slots, lambda2);
  for (let [id, utc] of wanted) {
    let moment = equal(utc, null) ? null : Date.parse(utc);
    let off = not(id in next);
    let on =
      equal(next[id], moment) &&
      rings.includes(moment) &&
      not(offered.includes(moment));
    let kept = equal(moment, null) ? off : on;
    true_is_assert_json(kept, {
      step,
      id,
      utc,
      next,
      rings,
      offered: offered.length,
    });
  }
  let r = rings.length;
  return r;
}
