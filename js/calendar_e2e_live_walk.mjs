import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_walk_secret_read } from "./calendar_walk_secret_read.mjs";
import { calendar_e2e_host_add_named } from "./calendar_e2e_host_add_named.mjs";
import { calendar_e2e_guest_walk_secret } from "./calendar_e2e_guest_walk_secret.mjs";
import { calendar_e2e_hosts_remove_named } from "./calendar_e2e_hosts_remove_named.mjs";
export async function calendar_e2e_live_walk() {
  arguments_assert(arguments, 0);
  ("Walks the LIVE calendar page, christarose.org/calendar, as new guests do - the same walk ",
    fn_name("calendar_e2e_guest_walk_secret"),
    ' makes over the dev build - against a throwaway host made in the live database for it and removed after (human, 2026-11-30, asked for a secret file "so the guid is only known to that file", so a headless browser can pass the live spam check). Answers {ok, failures, flows}.');
  ("Never walks a real host's link: the walk host is made here, its link handed to no one, and every row it and its guests leave is swept by uid (fb_walk_) - even after a walk that died - so no real person's page shows a test guest.");
  ("Needs the secret on this machine and on the live server: ",
    fn_name("calendar_walk_secret_put"),
    " does both, once.");
  let secret = await calendar_walk_secret_read();
  let host = await calendar_e2e_host_add_named("calendar");
  try {
    let walked = await calendar_e2e_guest_walk_secret(
      "https://christarose.org/calendar#host=" + host.slug,
      secret,
    );
    return walked;
  } finally {
    await calendar_e2e_hosts_remove_named("calendar");
  }
}
