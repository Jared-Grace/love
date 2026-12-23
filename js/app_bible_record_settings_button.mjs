import { arguments_assert } from "./arguments_assert.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { firebase_auth_ensure } from "./firebase_auth_ensure.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { null_is } from "./null_is.mjs";
import { app_shared_button_wide } from "./app_shared_button_wide.mjs";
export function app_bible_record_settings_button(
  container,
  label,
  busy_words,
  failed_words,
  work,
  said_of,
) {
  "$plain label, busy_words, failed_words";
  "One of the recorder's Settings buttons that does a job against storage: pressed, it says busy_words, signs in, runs work, and then says what said_of makes of work's answer - or failed_words when anything went wrong. A second press while it runs does nothing.";
  arguments_assert(arguments, 6);
  let button = null;
  let busy = false;
  async function press() {
    if (busy) {
      return;
    }
    busy = true;
    html_text_set(button, busy_words);
    async function signed_in_work() {
      await firebase_auth_ensure(container);
      let answer = await work();
      return answer;
    }
    let answer = await catch_null_async(signed_in_work);
    busy = false;
    if (null_is(answer)) {
      html_text_set(button, failed_words);
      return;
    }
    let said = said_of(answer);
    html_text_set(button, said);
  }
  button = app_shared_button_wide(container, label, press);
}
