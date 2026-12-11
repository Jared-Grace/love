import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { equal } from "./equal.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { add } from "./add.mjs";
export async function calendar_e2e_busy_blocks_walk() {
  arguments_assert(arguments, 0);
  ('Walks a one-day busy time on the test server the way a guest meets it, and answers {ok, steps, failed}. The host marks one free slot busy; the guest must no longer be offered it, must be refused when booking it anyway, and must be offered it again once the host removes the busy time. The browser walk of busy times only looks at the host\'s own list, so it stays green if busy times stop blocking guests (human, 2026-12-11: "is there sufficient testing for the busy items?").');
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
          fn_name("calendar_e2e_busy_blocks_walk"),
          " stopped at ",
        ]) + step,
      );
    }
    steps.push(step);
  }
  function same_slot(a, b) {
    let r = equal(a.day, b.day) && equal(a.start_minute, b.start_minute);
    return r;
  }
  async function free_slots(key) {
    let free = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      key,
    );
    let eq = equal(free.status, 200);
    check("free_answers", eq, free);
    let r2 = free.body.slots;
    return r2;
  }
  try {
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
    let guest_key = proved.body.key;
    let confirmed = await calendar_e2e_test_ask(
      "POST",
      "confirm",
      {
        code: proved.body.code,
        via: "whatsapp",
        whatsapp: "15550000003",
      },
      host_key,
    );
    check(
      "confirm",
      equal(confirmed.status, 200) && confirmed.body.ok,
      confirmed,
    );
    let before = await free_slots(guest_key);
    ("A soon slot is the test Worker's extra time a few minutes ahead, offered outside every opening and so outside every busy time too; the walk takes the first slot that comes from the host's hours.");
    function from_hours(s) {
      let r5 = not(s.soon);
      return r5;
    }
    let slot = before.find(from_hours);
    check("free_open", slot, {
      slots: before.length,
    });
    function is_slot(s) {
      let r3 = same_slot(s, slot);
      return r3;
    }
    let busy = await calendar_e2e_test_ask(
      "POST",
      "dated_save",
      {
        day: slot.day,
        start_minute: slot.start_minute,
        end_minute: add(slot.start_minute, 30),
        open: false,
      },
      host_key,
    );
    check("host_adds_busy", equal(busy.status, 200) && busy.body.ok, busy);
    let during = await free_slots(guest_key);
    let b2 = during.some(is_slot);
    let n = not(b2);
    check("guest_not_offered_busy", n, {
      slot,
      slots: during.length,
    });
    let booking = await calendar_e2e_test_ask(
      "POST",
      "book",
      {
        host: slug,
        timezone: "UTC",
        day: slot.day,
        start_minute: slot.start_minute,
        weekly: false,
        via: "whatsapp",
      },
      guest_key,
    );
    let n2 = not(booking.body.ok);
    check("guest_booking_busy_refused", n2, booking);
    let removed = await calendar_e2e_test_ask(
      "POST",
      "dated_delete",
      {
        day: slot.day,
        start_minute: slot.start_minute,
      },
      host_key,
    );
    check(
      "host_removes_busy",
      equal(removed.status, 200) && removed.body.ok,
      removed,
    );
    let after = await free_slots(guest_key);
    let v = after.some(is_slot);
    check("guest_offered_again", v, {
      slot,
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
  let r4 = {
    ok,
    steps,
    failed,
  };
  return r4;
}
