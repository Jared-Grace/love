import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_guest_walk_secret } from "./calendar_e2e_guest_walk_secret.mjs";
export async function calendar_e2e_guest_walk(url) {
  arguments_assert(arguments, 1);
  ("$plain url");
  ("Walks the calendar booking page at url as new guests do, for a page whose spam check passes in a headless browser (the dev build on the test Worker); see ",
    fn_name("calendar_e2e_guest_walk_secret"),
    ", which also walks the live page. Answers {ok, failures, flows}.");
  let r = await calendar_e2e_guest_walk_secret(url, null);
  return r;
}
