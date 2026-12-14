import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_test_ask } from "./calendar_e2e_test_ask.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
export async function calendar_e2e_test_guest_proven(slug, host_key, whatsapp) {
  arguments_assert(arguments, 3);
  ("A new guest of host slug on the test server, proven the way a real one is: the guest asks for a code, and the host confirms it with the guest's whatsapp. Answers {key, said}: key is the guest's session key, or null when either step was refused, and said is the answer that refused it.");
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
  if (not(equal(proved.status, 200) && proved.body.ok)) {
    let r = {
      key: null,
      said: proved,
    };
    return r;
  }
  let confirmed = await calendar_e2e_test_ask(
    "POST",
    "confirm",
    {
      code: proved.body.code,
      via: "whatsapp",
      whatsapp,
    },
    host_key,
  );
  let ok = equal(confirmed.status, 200) && confirmed.body.ok;
  let r2 = {
    key: ok ? proved.body.key : null,
    said: confirmed,
  };
  return r2;
}
