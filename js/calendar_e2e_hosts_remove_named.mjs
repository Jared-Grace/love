import { equal } from "./equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { fn_name } from "./fn_name.mjs";
import { assert_json } from "./assert_json.mjs";
import { calendar_db_named_execute } from "./calendar_db_named_execute.mjs";
export async function calendar_e2e_hosts_remove_named(database_name) {
  arguments_assert(arguments, 1);
  ("Removes every throwaway host that ",
    fn_name("calendar_e2e_host_add_named"),
    " wrote into the named calendar database - calendar_test or calendar (live) - (uids starting fb_walk_), with their openings, sessions, proofs and meetings. Only the database's name comes in, and only those two names are taken, so nothing passed in reaches the SQL; a walk that died before its own cleanup is swept up by the next one.");
  ("Guests too, but only a guest who never dealt with anyone but a walk host - one a walk made and then died before deleting. A real person never reaches a walk host, whose link is made here and handed to no one, and the test is that the guest has no proof and no meeting with any other host, so a real person is never swept. They go first, while the proofs that name them still exist.");
  let known =
    equal(database_name, "calendar") || equal(database_name, "calendar_test");
  assert_json(known, {
    database_name,
  });
  let host_uids = "(SELECT uid FROM hosts WHERE uid LIKE 'fb_walk_%')";
  let walk_only_guests =
    "(SELECT guest_uid FROM proofs WHERE host_uid IN " +
    host_uids +
    " AND guest_uid NOT IN (SELECT guest_uid FROM proofs WHERE host_uid NOT IN " +
    host_uids +
    ") AND guest_uid NOT IN (SELECT guest_uid FROM meetings WHERE host_uid NOT IN " +
    host_uids +
    ") AND guest_uid NOT IN (SELECT host_uid FROM meetings))";
  let cleanup = [
    "DELETE FROM sessions WHERE uid IN " + walk_only_guests + ";",
    "DELETE FROM people WHERE uid NOT LIKE 'fb_%' AND uid NOT LIKE 'firebase_%' AND uid IN " +
      walk_only_guests +
      ";",
    "DELETE FROM meetings WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM proofs WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM openings WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM openings_dated WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM sessions WHERE uid LIKE 'fb_walk_%';",
    "DELETE FROM hosts WHERE uid LIKE 'fb_walk_%';",
    "DELETE FROM people WHERE uid LIKE 'fb_walk_%';",
  ];
  let sql = cleanup.join(" ");
  await calendar_db_named_execute(database_name, sql);
}
