import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_loading } from "./html_loading.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { app_shared_problem_words_set } from "./app_shared_problem_words_set.mjs";
import { storage_local_set } from "./storage_local_set.mjs";
import { app_calendar } from "./app_calendar.mjs";
export async function app_calendar_guest_proof_form_code_get({
  form_problem,
  problem_show,
  problem_clear,
  check,
  status,
  slug,
  zone,
  via,
  key,
  on_key,
  on_started,
}) {
  "Sends the guest's request for a code that proves their WhatsApp number or Messenger profile, once the form reads right and the bot check has passed, and says in plain words why the server refused when it did.";
  arguments_assert(arguments, 1);
  let problem = form_problem();
  let b = equal(problem, null);
  if (not(b)) {
    problem_show(problem);
    return;
  }
  problem_clear();
  let token = check.token();
  if (equal(token, "")) {
    html_text_content_set(status, "Wait for the check above to finish.");
    return;
  }
  let prove_body = {
    turnstile: token,
    host: slug,
    name: "",
    timezone: zone,
    via,
  };
  async function prove_send() {
    let r = await calendar_api_call("POST", "prove", prove_body, key);
    return r;
  }
  let started = await html_loading(prove_send);
  check.reset();
  if (not(started.body.ok)) {
    let words = {
      messenger: "This host does not take Messenger calls now. Pick WhatsApp.",
      timezone: "Your time zone could not be read. Try another browser.",
      rate: "Too many tries. Wait a minute and try again.",
      turnstile: "The check failed. Try again.",
      network: "No connection. Try again.",
    };
    let text = property_get_or(
      words,
      started.body.reason,
      "Could not get a code. Try again.",
    );
    app_shared_problem_words_set(status, text);
    return;
  }
  storage_local_set(app_calendar, "guest_details", {
    via,
  });
  if (started.body.key) {
    on_key(started.body.key);
  }
  await on_started();
}
