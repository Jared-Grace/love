import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { multiply } from "./multiply.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { calendar_e2e_test_guest_proven } from "./calendar_e2e_test_guest_proven.mjs";
import { calendar_e2e_reminders_walk_page } from "./calendar_e2e_reminders_walk_page.mjs";
export async function calendar_e2e_reminders_walk() {
  arguments_assert(arguments, 0);
  ("Walks the Remind today list on the dev page's host home, and answers {ok, steps, failed} (human, 2026-12-22, chose a daily list the host sends by hand). On the test server a guest whose saved zone is Asia/Manila books a confirmed meeting a few hours ahead; home must show the list once, with one WhatsApp link to that guest whose typed reminder says the meeting's hour in Manila and says it is their time.");
  ("The host is in UTC and the guest eight hours ahead, so a reminder written in the host's clock would carry the wrong hour and fail.");
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let steps = [];
  let failed = null;
  let keys = [];
  let whatsapp = "15550000008";
  let zone = "Asia/Manila";
  function check(step, passed, said) {
    if (not(passed)) {
      failed = {
        step,
        said,
      };
      throw new Error(
        fn_name("calendar_e2e_reminders_walk") + " stopped at " + step,
      );
    }
    steps.push(step);
  }
  try {
    let body = {
      messenger: host.slug,
      max: "",
      max_guest: "",
      notice: "1",
      days_ahead: "14",
      meeting_minutes: "30",
      block_minutes: "30",
    };
    let saved = await calendar_e2e_test_ask(
      "POST",
      "host_rules_save",
      body,
      host.host_key,
    );
    check("rules_saved", equal(saved.status, 200) && saved.body.ok, saved);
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
    let now = date_now_milliseconds();
    function start_of(s) {
      let r2 =
        Date.parse(s.day + "T00:00:00.000Z") + multiply(s.start_minute, 60000);
      return r2;
    }
    function in_a_few_hours(s) {
      let start = start_of(s);
      let r3 =
        not(s.soon) &&
        less_than_equal(now + multiply(2, 3600000), start) &&
        less_than_equal(start, now + multiply(20, 3600000));
      return r3;
    }
    let slot = free.body.slots.find(in_a_few_hours);
    let b = equal(slot, undefined);
    let n = not(b);
    check("free_within_a_day", n, {
      slots: free.body.slots.length,
    });
    let guest = await calendar_e2e_test_guest_proven(
      host.slug,
      host.host_key,
      whatsapp,
    );
    let b2 = equal(guest.key, null);
    let n2 = not(b2);
    check("guest_proven", n2, guest.said);
    keys.push(guest.key);
    let booking = {
      host: host.slug,
      timezone: zone,
      day: slot.day,
      start_minute: slot.start_minute,
      weekly: false,
      via: "whatsapp",
    };
    let booked = await calendar_e2e_test_ask(
      "POST",
      "book",
      booking,
      guest.key,
    );
    check("guest_books", equal(booked.status, 200) && booked.body.ok, booked);
    let seen = await calendar_e2e_reminders_walk_page(host);
    let eq2 = equal(seen.errors.length, 0);
    check("page_no_errors", eq2, seen);
    let eq3 = equal(seen.headings, 1);
    check("list_shown_once", eq3, seen);
    let eq4 = equal(seen.hrefs.length, 1);
    check("one_reminder", eq4, seen);
    let href = seen.hrefs.at(0);
    let v = href.startsWith("https://wa.me/" + whatsapp + "?text=");
    check("to_the_guest", v, {
      href,
    });
    let v2 = href.split("?text=").at(1);
    let typed = decodeURIComponent(v2).replace(/\s/g, " ");
    ("Only the start's hour and minute are looked for, as 7:00, since a range shares one AM or PM between both ends and may set it after the end.");
    let v3 = start_of(slot);
    let parts = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: zone,
    }).formatToParts(new Date(v3));
    function part_value(type) {
      function matches(p) {
        let r4 = equal(p.type, type);
        return r4;
      }
      let r5 = parts.find(matches).value;
      return r5;
    }
    let hour = part_value("hour") + ":" + part_value("minute");
    check("guest_hour", typed.includes(hour) && typed.includes("(your time)"), {
      typed,
      hour,
    });
  } catch (e) {
    if (equal(failed, null)) {
      failed = {
        step: "thrown",
        said: String(e),
      };
    }
  } finally {
    for (let key of keys) {
      await calendar_e2e_test_ask("POST", "delete_me", {}, key);
    }
    await calendar_e2e_test_hosts_remove();
  }
  let r = {
    ok: equal(failed, null),
    steps,
    failed,
  };
  return r;
}
