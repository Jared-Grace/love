import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_hosts_remove } from "./calendar_e2e_test_hosts_remove.mjs";
import { calendar_e2e_test_host_add } from "./calendar_e2e_test_host_add.mjs";
import { not } from "./not.mjs";
import { fn_name } from "./fn_name.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { equal } from "./equal.mjs";
import { calendar_e2e_zone_walk_book } from "./calendar_e2e_zone_walk_book.mjs";
import { calendar_e2e_rules_clash_walk_page } from "./calendar_e2e_rules_clash_walk_page.mjs";
import { greater_than } from "./greater_than.mjs";
export async function calendar_e2e_rules_clash_walk() {
  arguments_assert(arguments, 0);
  ("Walks the Rules screen on the dev page as a host whose meetings now overlap, and answers {ok, steps, failed} (human, 2026-12-18, chose warning the host when new rules make booked meetings overlap). On the test server, two guests book back-to-back half hours while meetings are 30 minutes long; the host then makes meetings 60 minutes long, and the screen must warn about both meetings and show both cards.");
  await calendar_e2e_test_hosts_remove();
  let host = await calendar_e2e_test_host_add();
  let steps = [];
  let failed = null;
  function check(step, passed, said) {
    if (not(passed)) {
      failed = {
        step,
        said,
      };
      throw new Error(
        fn_name("calendar_e2e_rules_clash_walk") + " stopped at " + step,
      );
    }
    steps.push(step);
  }
  let keys = [];
  async function rules(minutes) {
    let body = {
      messenger: host.slug,
      max: "",
      max_guest: "",
      notice: "24",
      days_ahead: "14",
      meeting_minutes: String(minutes),
      block_minutes: String(minutes),
    };
    let saved = await calendar_e2e_test_ask(
      "POST",
      "host_rules_save",
      body,
      host.host_key,
    );
    check("rules_" + minutes, equal(saved.status, 200) && saved.body.ok, saved);
  }
  try {
    await rules(30);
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
    function lambda(s) {
      let n = not(s.soon);
      return n;
    }
    let later = free.body.slots.filter(lambda);
    function pair_start(s) {
      function lambda2(t) {
        let r3 =
          equal(t.day, s.day) && equal(t.start_minute, s.start_minute + 30);
        return r3;
      }
      let r2 = later.some(lambda2);
      return r2;
    }
    let first = later.find(pair_start);
    let b = equal(first, undefined);
    let n2 = not(b);
    check("free_back_to_back", n2, {
      slots: later.length,
    });
    function lambda3(t) {
      let r4 =
        equal(t.day, first.day) &&
        equal(t.start_minute, first.start_minute + 30);
      return r4;
    }
    let second = later.find(lambda3);
    await calendar_e2e_zone_walk_book(
      host,
      check,
      keys,
      first,
      false,
      "15550000006",
    );
    await calendar_e2e_zone_walk_book(
      host,
      check,
      keys,
      second,
      false,
      "15550000007",
    );
    await rules(60);
    let seen = await calendar_e2e_rules_clash_walk_page(host);
    let eq2 = equal(seen.errors.length, 0);
    check("page_no_errors", eq2, seen);
    let g = greater_than(seen.warned, 0);
    check("warning_shown", g, seen);
    let eq3 = equal(seen.cards, 2);
    check("both_cards_shown", eq3, seen);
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
