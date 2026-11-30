import { not_equal } from "./not_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_api_shapes_merge } from "./calendar_api_shapes_merge.mjs";
import { calendar_api_shape } from "./calendar_api_shape.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { list_map } from "./list_map.mjs";
import { subtract } from "./subtract.mjs";
export async function calendar_e2e_life_walk() {
  arguments_assert(arguments, 0);
  ("Walks a whole guest and host life on the test server, one request at a time, the way the pages send them (human, 2026-11-29: \"calendar needs to have a lot of testing to make sure it works so that any future deploys won't break existing users\"). A host cannot sign in with Facebook from a script, so a throwaway host is written into the test database; everything after that goes through the server: the guest asks for a code, cannot book yet, the host sees the code waiting and confirms it, the guest's own link key works and so does the first key, the guest books once and every week, both sides see the meetings, the guest cancels both and deletes themself, and the old key is then refused. Throwaway hosts are removed before and after, whatever happened. Answers {ok, steps, failed}: steps lists each step passed, failed names the first one that did not, with what the server said.");
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let slug = host.slug;
  let host_key = host.host_key;
  let steps = [];
  let failed = null;
  let shapes = {};
  function check(step, passed, said) {
    if (not(passed)) {
      failed = {
        step,
        said,
      };
      throw new Error(
        text_combine_multiple([
          fn_name("calendar_e2e_life_walk"),
          " stopped at ",
        ]) + step,
      );
    }
    steps.push(step);
    ('Each passed step also keeps the shape of the answer it got, so a deploy can check that an older page still finds every field it used to read (human, 2026-11-30, chose to test "the old page against the new server"). A step met more than once keeps every shape it saw.');
    if (
      not_equal(said, null) &&
      equal(typeof said, "object") &&
      "status" in said
    ) {
      shapes = calendar_api_shapes_merge(shapes, {
        [step]: calendar_api_shape(said),
      });
    }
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
  function meeting_id(m) {
    let r2 = m.id;
    return r2;
  }
  function proof_code(p) {
    let r3 = p.code;
    return r3;
  }
  try {
    let free = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      null,
    );
    check(
      "free_open",
      equal(free.status, 200) && greater_than_equal(free.body.slots.length, 2),
      free,
    );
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
    check(
      "prove",
      equal(proved.status, 200) &&
        proved.body.ok &&
        proved.body.key &&
        proved.body.code,
      proved,
    );
    let guest_key = proved.body.key;
    let code = proved.body.code;
    let waiting_guest = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      guest_key,
    );
    check(
      "guest_sees_code",
      equal(waiting_guest.status, 200) &&
        waiting_guest.body.proof &&
        equal(waiting_guest.body.proof.code, code),
      waiting_guest,
    );
    let body2 = book_body(free.body.slots[0], false);
    let early = await calendar_e2e_test_ask("POST", "book", body2, guest_key);
    let n = not(early.body.ok);
    check("book_refused_before_confirm", n, early);
    let waiting_host = await calendar_e2e_test_ask(
      "GET",
      "upcoming",
      {},
      host_key,
    );
    let codes = list_map(waiting_host.body.proofs ?? [], proof_code);
    check(
      "host_sees_code",
      equal(waiting_host.status, 200) && codes.includes(code),
      waiting_host,
    );
    let confirmed = await calendar_e2e_test_ask(
      "POST",
      "confirm",
      {
        code,
        via: "whatsapp",
        whatsapp: "15550000001",
      },
      host_key,
    );
    check(
      "host_confirms",
      equal(confirmed.status, 200) &&
        confirmed.body.ok &&
        equal(confirmed.body.slug, slug) &&
        confirmed.body.key,
      confirmed,
    );
    let own_link = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      confirmed.body.key,
    );
    check(
      "own_link_key_works",
      equal(own_link.status, 200) &&
        own_link.body.proof &&
        own_link.body.proof.proven,
      own_link,
    );
    let fresh = await calendar_e2e_test_ask(
      "GET",
      "free",
      {
        host: slug,
      },
      guest_key,
    );
    let slots = fresh.body.slots;
    check(
      "first_key_still_works",
      equal(fresh.status, 200) && greater_than_equal(slots.length, 2),
      fresh,
    );
    let body3 = book_body(slots[0], false);
    let once = await calendar_e2e_test_ask("POST", "book", body3, guest_key);
    check("book_once", equal(once.status, 200) && once.body.ok, once);
    let body4 = book_body(slots[subtract(slots.length, 1)], true);
    let weekly = await calendar_e2e_test_ask("POST", "book", body4, guest_key);
    check("book_weekly", equal(weekly.status, 200) && weekly.body.ok, weekly);
    let guest_list = await calendar_e2e_test_ask(
      "GET",
      "upcoming",
      {},
      guest_key,
    );
    check(
      "guest_sees_meetings",
      equal(guest_list.status, 200) &&
        greater_than_equal(guest_list.body.meetings.length, 2),
      guest_list,
    );
    let host_list = await calendar_e2e_test_ask(
      "GET",
      "upcoming",
      {},
      host_key,
    );
    check(
      "host_sees_meetings",
      equal(host_list.status, 200) &&
        greater_than_equal(host_list.body.meetings.length, 2),
      host_list,
    );
    for (let id of list_map(guest_list.body.meetings, meeting_id)) {
      let cancelled = await calendar_e2e_test_ask(
        "POST",
        "cancel",
        {
          id,
        },
        guest_key,
      );
      check(
        "cancel",
        equal(cancelled.status, 200) && cancelled.body.ok,
        cancelled,
      );
    }
    let emptied = await calendar_e2e_test_ask("GET", "upcoming", {}, host_key);
    let eq = equal(emptied.body.meetings.length, 0);
    check("host_sees_none", eq, emptied);
    let deleted = await calendar_e2e_test_ask(
      "POST",
      "delete_me",
      {},
      guest_key,
    );
    check(
      "guest_deletes_self",
      equal(deleted.status, 200) && deleted.body.ok,
      deleted,
    );
    let gone = await calendar_e2e_test_ask("GET", "upcoming", {}, guest_key);
    let eq2 = equal(gone.status, 401);
    check("deleted_key_refused", eq2, gone);
  } catch (e) {
    if (equal(failed, null)) {
      failed = {
        step: "thrown",
        said: String(e),
      };
    }
  } finally {
    await calendar_e2e_test_hosts_remove();
  }
  let r4 = {
    ok: equal(failed, null),
    steps,
    failed,
    shapes,
  };
  return r4;
}
