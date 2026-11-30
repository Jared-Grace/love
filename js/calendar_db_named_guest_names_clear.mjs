import { equal } from "./equal.mjs";
import { subtract } from "./subtract.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { assert_json } from "./assert_json.mjs";
import { calendar_db_named } from "./calendar_db_named.mjs";
import { calendar_db_person_delete } from "./calendar_db_person_delete.mjs";
export async function calendar_db_named_guest_names_clear(database_name) {
  arguments_assert(arguments, 1);
  ('Clears the names guests gave before the calendar stopped asking for one, in the named database - calendar_test or calendar (live). Since 2026-11-24 a guest\'s name is never stored (human: "goal is collect less info to have less PIN or PII"), but rows written before that kept theirs, so the privacy page could not yet say guests give no name (human, 2026-12-01, chose to clear them, with no copy kept - a copy would keep what this removes).');
  ("Two steps. Guests named E2E Test are the browser walks' own leftovers, so they are deleted outright, with everything that points at them - but only one holding no meeting that is still on. Then every other guest's name is set to empty text; a host's name stays, because their booking link shows it.");
  ("Answers counts only - {test_guests_deleted, names_cleared, names_left} - never a name or an id, and throws unless names_left is 0. Running it again finds nothing and changes nothing.");
  let known =
    equal(database_name, "calendar") || equal(database_name, "calendar_test");
  assert_json(known, {
    database_name,
  });
  let db = calendar_db_named(database_name);
  let not_host = "uid NOT IN (SELECT uid FROM hosts)";
  let test_rows = await db
    .prepare(
      "SELECT uid FROM people WHERE name = 'E2E Test' AND " +
        not_host +
        " AND uid NOT IN (SELECT guest_uid FROM meetings WHERE cancelled_at IS NULL)",
    )
    .bind()
    .all();
  let test_guests_deleted = 0;
  for (let row of test_rows.results) {
    let removed = await calendar_db_person_delete(db, row.uid);
    if (removed) {
      test_guests_deleted = test_guests_deleted + 1;
    }
  }
  let named_sql =
    "SELECT COUNT(*) AS n FROM people WHERE name != '' AND " + not_host;
  let before = await db.prepare(named_sql).bind().first();
  await db
    .prepare("UPDATE people SET name = '' WHERE name != '' AND " + not_host)
    .bind()
    .run();
  let after = await db.prepare(named_sql).bind().first();
  let r = {
    test_guests_deleted,
    names_cleared: subtract(before.n, after.n),
    names_left: after.n,
  };
  let b = equal(after.n, 0);
  assert_json(b, r);
  return r;
}
