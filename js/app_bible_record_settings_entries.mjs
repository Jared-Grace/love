import { round } from "./round.mjs";
import { divide } from "./divide.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { firebase_auth_ensure } from "./firebase_auth_ensure.mjs";
import { app_bible_record_takes_uploaded_free } from "./app_bible_record_takes_uploaded_free.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_shared_button_wide } from "./app_shared_button_wide.mjs";
export function app_bible_record_settings_entries(container) {
  "The entries only the recorder offers in Settings: a button that takes off the phone every video already backed up or sent, to free room (human 2026-12-16: settings should have a button to delete videos locally that have already been uploaded - deleting should still keep progress). Every passage stays green, and opening one fetches its video again.";
  "NO CONFIRM: nothing is lost by it - only a video storage already holds the same of goes, and it comes back by opening its passage.";
  arguments_assert(arguments, 1);
  let button = null;
  let busy = false;
  async function free() {
    if (busy) {
      return;
    }
    busy = true;
    html_text_set(button, "⏳ Freeing space...");
    async function work() {
      await firebase_auth_ensure(container);
      let counts = await app_bible_record_takes_uploaded_free();
      return counts;
    }
    let counts = await catch_null_async(work);
    busy = false;
    if (null_is(counts)) {
      html_text_set(button, "❌ Could not free space - try again");
      return;
    }
    let freed = property_get(counts, "freed");
    let bytes = property_get(counts, "bytes");
    let n = divide(bytes, 1000000);
    let megabytes = round(n);
    let v = String(freed);
    let v2 = String(megabytes);
    let said = text_combine_multiple([
      "✅ ",
      v,
      " videos taken off this phone - ",
      v2,
      " MB freed",
    ]);
    html_text_set(button, said);
  }
  button = app_shared_button_wide(
    container,
    "🧹 Free space: delete videos on this phone that are already uploaded",
    free,
  );
}
