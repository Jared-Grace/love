import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_meetings_kept_world } from "./calendar_meetings_kept_world.mjs";
import { equal } from "./equal.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
export async function calendar_invite_gate_run() {
  arguments_assert(arguments, 0);
  ("The host's invite link, walked through ",
    fn_name("calendar_meetings_kept_world"),
    " (human, 2026-12-14: \"don't want people's scheduled meetings getting missed\"). The host makes a link for a WhatsApp number; the key it carries books at once with no code to prove, and the meeting shows on the host's list confirmed, not waiting. The same number invited again is the same guest, a guest may not make links, and a Messenger link is refused while the host has no Messenger name.");
  let now_iso = "2026-12-14T10:00:00.000Z";
  let world = await calendar_meetings_kept_world(now_iso);
  let cases = {};
  let invite_body = {
    name: "Invited",
    via: "whatsapp",
    contact: "15550000009",
  };
  let invited = await world.ask(
    "POST",
    "invite",
    invite_body,
    world.host_key,
    now_iso,
  );
  cases.invite_made =
    equal(invited.status, 200) &&
    invited.body.ok &&
    equal(invited.body.slug, "h") &&
    equal(typeof invited.body.key, "string");
  let book_body = {
    host: "h",
    timezone: "Asia/Manila",
    day: "2026-12-16",
    start_minute: 600,
    weekly: false,
    via: "whatsapp",
  };
  let booked = await world.ask(
    "POST",
    "book",
    book_body,
    invited.body.key,
    now_iso,
  );
  cases.books_with_no_code = equal(booked.status, 200) && booked.body.ok;
  let listed = await world.ask("GET", "upcoming", {}, world.host_key, now_iso);
  function lambda(m) {
    let eq = equal(m.other.whatsapp, "15550000009");
    return eq;
  }
  let mine = listed.body.meetings.filter(lambda);
  cases.host_sees_it_confirmed =
    equal(mine.length, 1) &&
    mine.at(0).hosting &&
    not(mine.at(0).waiting) &&
    equal(mine.at(0).next_utc, "2026-12-16T10:00:00.000Z");
  let again = await world.ask(
    "POST",
    "invite",
    invite_body,
    world.host_key,
    now_iso,
  );
  cases.same_number_same_guest =
    again.body.ok && equal(again.body.uid, invited.body.uid);
  let by_guest = await world.ask(
    "POST",
    "invite",
    invite_body,
    world.guest_key,
    now_iso,
  );
  cases.guest_may_not_invite = equal(by_guest.status, 403);
  let messenger_body = {
    name: "Invited",
    via: "messenger",
    contact: "https://www.facebook.com/someone",
  };
  let by_messenger = await world.ask(
    "POST",
    "invite",
    messenger_body,
    world.host_key,
    now_iso,
  );
  cases.messenger_needs_host_name =
    equal(by_messenger.status, 400) &&
    equal(by_messenger.body.reason, "messenger");
  function lambda2(v) {
    let eq2 = equal(v, true);
    return eq2;
  }
  let all_true = Object.values(cases).every(lambda2);
  true_is_assert_json(all_true, {
    cases,
    invited,
    booked,
    listed: listed.body,
  });
  return cases;
}
