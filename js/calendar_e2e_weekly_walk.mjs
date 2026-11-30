import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { multiply } from "./multiply.mjs";
import { calendar_e2e_page_unavailable_shows } from "./calendar_e2e_page_unavailable_shows.mjs";
import { calendar_e2e_page_forget } from "./calendar_e2e_page_forget.mjs";
export async function calendar_e2e_weekly_walk() {
  arguments_assert(arguments, 0);
  ('Walks a weekly booking over a week someone else holds, on the test server (human, 2026-11-29: "if they choose weekly but some date(s) are unavailable, then those should be listed clearly as unavailable when they see their upcoming meetings ... and later weekly requests should be synced by alarms app?"). A second guest books one time a week out; the first guest then books that time every week from the week before. The first guest\'s weekly meeting must list the taken week as unavailable, for the guest and for the host, and the alarms list must hold every confirmed meeting. When the second guest cancels, the week is no longer listed and the alarms list loses it. Throwaway hosts are removed before and after, whatever happened. Answers {ok, steps, failed}.');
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
          fn_name("calendar_e2e_weekly_walk"),
          " stopped at ",
        ]) + step,
      );
    }
    steps.push(step);
  }
  async function proven_guest(whatsapp) {
    let proved = await calendar_e2e_test_ask(
      "POST",
      "prove",
      {
        turnstile: "XXXX.DUMMY.TOKEN.XXXX",
        host: slug,
        timezone: "UTC",
        via: "whatsapp",
      },
      null,
    );
    check("prove", equal(proved.status, 200) && proved.body.ok, proved);
    let confirmed = await calendar_e2e_test_ask(
      "POST",
      "confirm",
      {
        code: proved.body.code,
        via: "whatsapp",
        whatsapp,
      },
      host_key,
    );
    check(
      "confirm",
      equal(confirmed.status, 200) && confirmed.body.ok,
      confirmed,
    );
    let r9 = proved.body.key;
    return r9;
  }
  function book_body(slot, weekly) {
    let r = {
      host: slug,
      timezone: "UTC",
      day: slot.day,
      start_minute: slot.start_minute,
      weekly,
      via: "whatsapp",
    };
    return r;
  }
  function day_after_week(day) {
    let r2 = new Date(Date.parse(day + "T00:00:00Z") + multiply(7, 86400000))
      .toISOString()
      .slice(0, 10);
    return r2;
  }
  function weekly_of(said) {
    function weekly_is(m) {
      let r4 = m.weekly;
      return r4;
    }
    let r3 = said.body.meetings.find(weekly_is);
    return r3;
  }
  function lists_only(meeting, start_utc) {
    let listed = meeting ? (meeting.unavailable_utc ?? []) : [];
    let r5 =
      equal(listed.length, 1) &&
      equal(Date.parse(listed[0]), Date.parse(start_utc));
    return r5;
  }
  let keys = [];
  try {
    let free = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      null,
    );
    let eq = equal(free.status, 200);
    check("free_open", eq, free);
    let slots = free.body.slots;
    function partnered(s) {
      let later = day_after_week(s.day);
      function partner(t) {
        let r6 = equal(t.day, later) && equal(t.start_minute, s.start_minute);
        return r6;
      }
      let found = slots.some(partner);
      return found;
    }
    let first = slots.find(partnered);
    check("two_weeks_open", first, {
      slots: slots.length,
    });
    let later_day = day_after_week(first.day);
    function partner2(t) {
      let r7 =
        equal(t.day, later_day) && equal(t.start_minute, first.start_minute);
      return r7;
    }
    let second = slots.find(partner2);
    let key_b = await proven_guest("15550000002");
    keys.push(key_b);
    let body2 = book_body(second, false);
    let once = await calendar_e2e_test_ask("POST", "book", body2, key_b);
    check(
      "other_guest_books_week_two",
      equal(once.status, 200) && once.body.ok,
      once,
    );
    let key_a = await proven_guest("15550000003");
    keys.push(key_a);
    let body3 = book_body(first, true);
    let weekly = await calendar_e2e_test_ask("POST", "book", body3, key_a);
    check(
      "guest_books_weekly_over_it",
      equal(weekly.status, 200) && weekly.body.ok,
      weekly,
    );
    let guest_list = await calendar_e2e_test_ask("GET", "upcoming", {}, key_a);
    check(
      "guest_sees_week_unavailable",
      equal(guest_list.status, 200) &&
        lists_only(weekly_of(guest_list), second.start_utc),
      guest_list,
    );
    let host_list = await calendar_e2e_test_ask(
      "GET",
      "upcoming",
      {},
      host_key,
    );
    check(
      "host_sees_week_unavailable",
      equal(host_list.status, 200) &&
        lists_only(weekly_of(host_list), second.start_utc),
      host_list,
    );
    let page_seen = await calendar_e2e_page_unavailable_shows(key_a, host_key, [
      second.start_utc,
    ]);
    check("page_shows_week_unavailable", page_seen.ok, page_seen);
    let alarms = await calendar_e2e_test_ask(
      "GET",
      "alarms",
      {
        host: slug,
      },
      null,
    );
    check(
      "alarms_hold_every_meeting",
      equal(alarms.status, 200) && equal(alarms.body.meetings.length, 6),
      alarms,
    );
    let b_list = await calendar_e2e_test_ask("GET", "upcoming", {}, key_b);
    let cancelled = await calendar_e2e_test_ask(
      "POST",
      "cancel",
      {
        id: b_list.body.meetings[0].id,
      },
      key_b,
    );
    check(
      "other_guest_cancels",
      equal(cancelled.status, 200) && cancelled.body.ok,
      cancelled,
    );
    let freed = await calendar_e2e_test_ask("GET", "upcoming", {}, key_a);
    let freed_weekly = weekly_of(freed);
    check(
      "freed_week_not_listed",
      freed_weekly && equal((freed_weekly.unavailable_utc ?? [1]).length, 0),
      freed,
    );
    let alarms_after = await calendar_e2e_test_ask(
      "GET",
      "alarms",
      {
        host: slug,
      },
      null,
    );
    ("Six rings before the cancel: the first guest's one week before the held one, the next four weeks of their weekly series (",
      fn_name("calendar_db_host_alarms"),
      " sends four), and the second guest's one week. Five after it.");
    let eq2 = equal(alarms_after.body.meetings.length, 5);
    check("alarms_drop_cancelled", eq2, alarms_after);
    ('Then the host closes the first week of the weekly series, the whole day (human, 2026-11-30, chose "show host closed days as unavailable"). The weekly meeting must list that week as not available, name the week after it as next, and the alarms must leave it out: four rings - the first guest\'s one week before, and three of the four weekly weeks.');
    let series_first_ms = Date.parse(first.start_utc) + multiply(14, 86400000);
    let closed_utc = new Date(series_first_ms).toISOString();
    let closed_day = closed_utc.slice(0, 10);
    let closing = await calendar_e2e_test_ask(
      "POST",
      "dated_save",
      {
        day: closed_day,
        start_minute: 0,
        end_minute: 1440,
        open: false,
      },
      host_key,
    );
    check(
      "host_closes_a_week",
      equal(closing.status, 200) && closing.body.ok,
      closing,
    );
    let closed_list = await calendar_e2e_test_ask("GET", "upcoming", {}, key_a);
    let closed_weekly = weekly_of(closed_list);
    let next_after = Date.parse(closed_utc) + multiply(7, 86400000);
    check(
      "guest_sees_closed_week",
      lists_only(closed_weekly, closed_utc) &&
        equal(Date.parse(closed_weekly.next_utc), next_after),
      closed_list,
    );
    let page_closed = await calendar_e2e_page_unavailable_shows(
      key_a,
      host_key,
      [closed_utc],
    );
    check("page_shows_closed_week", page_closed.ok, page_closed);
    let alarms_closed = await calendar_e2e_test_ask(
      "GET",
      "alarms",
      {
        host: slug,
      },
      null,
    );
    let eq3 = equal(alarms_closed.body.meetings.length, 4);
    check("alarms_skip_closed_week", eq3, alarms_closed);
    let forgot = await calendar_e2e_page_forget(key_a);
    check("page_deletes_guest", forgot.ok, forgot);
    let after_forget = await calendar_e2e_test_ask(
      "GET",
      "upcoming",
      {},
      key_a,
    );
    let n = not(equal(after_forget.status, 200) && after_forget.body.ok);
    check("deleted_key_answers_nothing", n, after_forget);
    let alarms_forgot = await calendar_e2e_test_ask(
      "GET",
      "alarms",
      {
        host: slug,
      },
      null,
    );
    let eq4 = equal(alarms_forgot.body.meetings.length, 0);
    check("alarms_drop_deleted_guest", eq4, alarms_forgot);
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
  let r8 = {
    ok: equal(failed, null),
    steps,
    failed,
  };
  return r8;
}
