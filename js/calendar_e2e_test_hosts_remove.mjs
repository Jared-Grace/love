import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_hosts_remove_named } from "./calendar_e2e_hosts_remove_named.mjs";
export async function calendar_e2e_test_hosts_remove() {
  arguments_assert(arguments, 0);
  ("Removes every throwaway walk host from the test database; see ",
    fn_name("calendar_e2e_hosts_remove_named"),
    ".");
  await calendar_e2e_hosts_remove_named("calendar_test");
}
