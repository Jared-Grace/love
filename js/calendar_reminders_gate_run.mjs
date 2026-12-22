import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_reminders_due } from "./calendar_reminders_due.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { json_equal } from "./json_equal.mjs";
import { calendar_reminder_message } from "./calendar_reminder_message.mjs";
export function calendar_reminders_gate_run() {
  arguments_assert(arguments, 0);
  ("QA gate: ",
    fn_name("calendar_reminders_due"),
    " keeps only confirmed meetings the reader hosts that start within the next 24 hours, and ",
    fn_name("calendar_reminder_message"),
    " says the time in the guest's own zone, or names the zone when none is saved. Throws so the dispatcher exits nonzero.");
  let other = {
    name: "Ann",
    whatsapp: "15550000001",
    timezone: "Asia/Manila",
  };
  function m(id, hosting, waiting, next_utc) {
    let r = {
      id,
      hosting,
      waiting,
      next_utc,
      meeting_minutes: 25,
      other,
    };
    return r;
  }
  let meetings = [
    m("started", true, false, "2026-12-22T10:00:00.000Z"),
    m("soon", true, false, "2026-12-22T11:00:00.000Z"),
    m("waiting", true, true, "2026-12-22T12:00:00.000Z"),
    m("booked_as_guest", false, false, "2026-12-22T13:00:00.000Z"),
    m("day_edge", true, false, "2026-12-23T10:00:00.000Z"),
    m("past_day", true, false, "2026-12-23T10:01:00.000Z"),
  ];
  function id_of(x) {
    let r2 = x.id;
    return r2;
  }
  let found = calendar_reminders_due(meetings, "2026-12-22T10:00:00.000Z").map(
    id_of,
  );
  let wanted = ["soon", "day_edge"];
  true_is_assert_json(json_equal(found, wanted), {
    case: "due",
    found,
    wanted,
  });
  ("Spaces are compared as plain spaces, since the runtime writes thin and narrow ones around the dash and before PM, and which it writes differs between versions.");
  let zoned = calendar_reminder_message(meetings[1], "en-US").replace(
    /\s/g,
    " ",
  );
  let zoned_wanted =
    "Hi Ann, a reminder of our call: Tue, Dec 22, 7:00 – 7:25 PM (your time). See you then!";
  true_is_assert_json(json_equal(zoned, zoned_wanted), {
    case: "guest_zone",
    found: zoned,
    wanted: zoned_wanted,
  });
  let unzoned_meeting = {
    ...meetings[1],
    other: {
      name: "",
      whatsapp: "15550000001",
      timezone: null,
    },
  };
  let unzoned = calendar_reminder_message(unzoned_meeting, "en-US");
  let zone_parts = new Intl.DateTimeFormat("en-US", {
    timeZoneName: "short",
  }).formatToParts(new Date(unzoned_meeting.next_utc));
  function zone_part(part) {
    let r3 = part.type === "timeZoneName";
    return r3;
  }
  let zone_name = zone_parts.find(zone_part).value;
  let named =
    unzoned.startsWith("Hi, a reminder") &&
    !unzoned.includes("your time") &&
    unzoned.includes(" " + zone_name + ".");
  true_is_assert_json(named, {
    case: "no_zone_names_it",
    found: unzoned,
  });
}
