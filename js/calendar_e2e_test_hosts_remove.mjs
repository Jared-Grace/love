import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_db_named_execute } from "./calendar_db_named_execute.mjs";
export async function calendar_e2e_test_hosts_remove() {
  arguments_assert(arguments, 0);
  ("Removes every throwaway host that ",
    fn_name("calendar_e2e_test_host_add"),
    " wrote into the test database (uids starting fb_walk_), with their openings, sessions, proofs and meetings. Takes nothing, so nothing passed in reaches the SQL, and a walk that died before its own cleanup is swept up by the next one.");
  let host_uids = "(SELECT uid FROM hosts WHERE uid LIKE 'fb_walk_%')";
  let cleanup = [
    "DELETE FROM meetings WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM proofs WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM openings WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM openings_dated WHERE host_uid IN " + host_uids + ";",
    "DELETE FROM sessions WHERE uid LIKE 'fb_walk_%';",
    "DELETE FROM hosts WHERE uid LIKE 'fb_walk_%';",
    "DELETE FROM people WHERE uid LIKE 'fb_walk_%';",
  ];
  let sql = cleanup.join(" ");
  await calendar_db_named_execute("calendar_test", sql);
}
