import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_host_add_named } from "./calendar_e2e_host_add_named.mjs";
export async function calendar_e2e_test_host_add() {
  arguments_assert(arguments, 0);
  ("Writes a throwaway walk host into the test database and answers {host_uid, slug, host_key}; see ",
    fn_name("calendar_e2e_host_add_named"),
    ". Remove it again with ",
    fn_name("calendar_e2e_test_hosts_remove"),
    ".");
  let r = await calendar_e2e_host_add_named("calendar_test");
  return r;
}
