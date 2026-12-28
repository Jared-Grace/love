import { arguments_assert } from "./arguments_assert.mjs";
import { html_div } from "./html_div.mjs";
import { html_remove } from "./html_remove.mjs";
import { firebase_auth_ensure } from "./firebase_auth_ensure.mjs";
export async function app_g_verify_sign_in_ensure(parent) {
  "Before the review page sends anything up: signed in already, it goes straight on; otherwise the sign-in form appears inside the bar that was pressed, and the send goes on once it is filled in. Only the owner's sign-in is let write by the bucket's rules.";
  "Reading needs no sign-in, so a visitor can look at every sermon without one.";
  arguments_assert(arguments, 1);
  let form_area = html_div(parent);
  let user = await firebase_auth_ensure(form_area);
  html_remove(form_area);
  return user;
}
