import { arguments_assert } from "./arguments_assert.mjs";
import { html_clear } from "./html_clear.mjs";
import { firebase_auth_ensure } from "./firebase_auth_ensure.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { not } from "./not.mjs";
import { equal } from "./equal.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
export async function app_calendar_host_signed_in_key(host_area) {
  arguments_assert(arguments, 1);
  ("Signs the host in with the site's account, in host_area, and answers the new host session key, kept on this device; or null, with why drawn in host_area, when the account cannot host or the sign-in failed.");
  html_clear(host_area);
  let user = await firebase_auth_ensure(host_area);
  html_clear(host_area);
  html_div_text(host_area, "Loading...");
  let id_token = await user.getIdToken();
  let login = await calendar_api_call(
    "POST",
    "login_firebase",
    {
      id_token,
    },
    null,
  );
  if (not(login.body.ok)) {
    html_clear(host_area);
    html_div_text(
      host_area,
      equal(login.body.reason, "host_only")
        ? "This account cannot host yet."
        : "Could not sign in. Try again later.",
    );
    return null;
  }
  let key = login.body.key;
  storage_local_set(app_calendar, "host_key", key);
  return key;
}
