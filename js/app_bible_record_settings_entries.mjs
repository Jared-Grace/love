import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { divide_round } from "./divide_round.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_bible_record_settings_button } from "./app_bible_record_settings_button.mjs";
import { app_bible_record_takes_uploaded_free } from "./app_bible_record_takes_uploaded_free.mjs";
import { app_bible_record_storage_done_mark } from "./app_bible_record_storage_done_mark.mjs";
export function app_bible_record_settings_entries(container) {
  "The entries only the recorder offers in Settings: a button that takes off the phone every video already backed up or sent, to free room (human 2026-12-16: settings should have a button to delete videos locally that have already been uploaded - deleting should still keep progress). Every passage stays green, and opening one fetches its video again.";
  "NO CONFIRM: nothing is lost by it - only a video storage already holds the same of goes, and it comes back by opening its passage.";
  "And a button that finds every passage storage holds a video of and marks it recorded here (human 2026-12-22: opened from the internet address, the recorder should pick up past work) - the phone keeps its videos apart for each address, so a new address starts knowing none.";
  arguments_assert(arguments, 1);
  function freed_said(counts) {
    let freed = property_get(counts, "freed");
    let bytes = property_get(counts, "bytes");
    let megabytes = divide_round(bytes, 1000000);
    let v = String(freed);
    let v2 = String(megabytes);
    let said = text_combine_multiple([
      "✅ ",
      v,
      " videos taken off this phone - ",
      v2,
      " MB freed",
    ]);
    return said;
  }
  app_bible_record_settings_button(
    container,
    "🧹 Free space: delete videos on this phone that are already uploaded",
    "⏳ Freeing space...",
    "❌ Could not free space - try again",
    app_bible_record_takes_uploaded_free,
    freed_said,
  );
  function found_said(counts) {
    let found = property_get(counts, "found");
    let added = property_get(counts, "added");
    let v3 = String(found);
    let v4 = String(added);
    let said = text_combine_multiple([
      "✅ ",
      v3,
      " passages found in your backups - ",
      v4,
      " new on this phone",
    ]);
    return said;
  }
  app_bible_record_settings_button(
    container,
    "📥 Find my backed-up videos: show every backed-up passage as done",
    "⏳ Looking through your backups...",
    "❌ Could not look through your backups - try again",
    app_bible_record_storage_done_mark,
    found_said,
  );
}
