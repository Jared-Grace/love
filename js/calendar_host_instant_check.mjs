import { equal_not } from "./equal_not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_named } from "./calendar_db_named.mjs";
import { not } from "./not.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { calendar_db_guest_limit_read } from "./calendar_db_guest_limit_read.mjs";
export async function calendar_host_instant_check(database_name) {
  arguments_assert(arguments, 1);
  ("Why a host's own number might not be offered the instant time on the named calendar database (calendar is live). For each signed-in host, in the order read, answers yes/no facts and counts only, asking what the server asks: is the host's own number saved with 6 or more digits; how many proofs this host holds with that same number, by app and by confirmed or waiting; and how many meetings that number already holds against the most this host lets one guest hold, since a guest at the limit is shown no times at all.");
  ("★ NAMES NOTHING ABOUT ANYONE. No uid, slug, name or number leaves here, so the answer can be printed and kept. Only reads: every statement is a SELECT.");
  let db = calendar_db_named(database_name);
  let now_iso = new Date().toISOString();
  let hosts = await db
    .prepare(
      "SELECT h.uid, h.slug, p.whatsapp FROM hosts h JOIN people p ON p.uid = h.uid WHERE h.uid LIKE 'firebase_%' OR h.uid LIKE 'fb_%'",
    )
    .bind()
    .all();
  function digits(text) {
    let d = String(text ?? "").replace(/\D/g, "");
    return d;
  }
  let answers = [];
  for (let host of hosts.results) {
    let host_digits = digits(host.whatsapp);
    let b = less_than(host_digits.length, 6);
    let number_saved = not(b);
    let proofs = await db
      .prepare(
        "SELECT via, whatsapp, confirmed_at FROM proofs WHERE host_uid = ?1",
      )
      .bind(host.uid)
      .all();
    function same_number(row) {
      let r = number_saved && equal(digits(row.whatsapp), host_digits);
      return r;
    }
    let mine = proofs.results.filter(same_number);
    function count(via, confirmed) {
      function match(row) {
        let is_confirmed = equal_not(row.confirmed_at, null);
        let r = equal(row.via, via) && equal(is_confirmed, confirmed);
        return r;
      }
      let r = mine.filter(match).length;
      return r;
    }
    let held = number_saved
      ? await calendar_db_guest_limit_read(
          db,
          host.slug,
          null,
          host.whatsapp,
          null,
          now_iso,
        )
      : null;
    answers.push({
      host_number_saved: number_saved,
      host_number_digit_count: host_digits.length,
      whatsapp_confirmed: count("whatsapp", true),
      whatsapp_waiting: count("whatsapp", false),
      messenger_confirmed: count("messenger", true),
      messenger_waiting: count("messenger", false),
      held_by_host_number: held,
    });
  }
  return answers;
}
