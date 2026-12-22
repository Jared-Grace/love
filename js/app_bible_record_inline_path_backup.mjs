import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_auth_ensure } from "./firebase_auth_ensure.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { greater_than } from "./greater_than.mjs";
import { multiply_divide } from "./multiply_divide.mjs";
import { floor } from "./floor.mjs";
import { property_set } from "./property_set.mjs";
import { app_bible_record_backup_draw } from "./app_bible_record_backup_draw.mjs";
import { app_bible_record_backup_state } from "./app_bible_record_backup_state.mjs";
import { app_bible_record_drafts_upload_all } from "./app_bible_record_drafts_upload_all.mjs";
import { property_get } from "./property_get.mjs";
import { add } from "./add.mjs";
export async function app_bible_record_inline_path_backup(
  sign_in,
  busy,
  backup_button,
) {
  arguments_assert(arguments, 3);
  await firebase_auth_ensure(sign_in);
  let counts = null;
  ("COUNTS AS IT GOES (human 2026-12-01: x out of y videos uploaded), so slow and stuck look different.");
  ("A THIN BAR along the button's bottom edge fills as the video going up now is sent, with its percent beside the count (human 2026-12-02); between videos the bar is empty.");
  function progress(finished, total, sent, size) {
    let v2 = String(finished);
    let v3 = String(total);
    let words = text_combine_multiple([
      "⏳ ",
      v2,
      " of ",
      v3,
      " videos backed up...",
    ]);
    let percent = 0;
    if (greater_than(size, 0)) {
      let p = multiply_divide(100, sent, size);
      percent = floor(p);
      let v5 = String(percent);
      words = text_combine_multiple([words, " ", v5, "%"]);
    }
    property_set(state, "said", words);
    property_set(state, "percent", percent);
    app_bible_record_backup_draw();
  }
  ("CHECKING COUNTS TOO (human 2026-12-22: backing up 934 took a while before video 844 was being backed up - can it show progress before it uploads?): before anything is sent, storage is asked which videos it already has, and the bar fills as it answers.");
  function checking(finished, total) {
    let v6 = String(finished);
    let v7 = String(total);
    let words = text_combine_multiple([
      "⏳ Checking which are backed up: ",
      v6,
      " of ",
      v7,
      "...",
    ]);
    let p = multiply_divide(100, finished, total);
    let percent = floor(p);
    property_set(state, "said", words);
    property_set(state, "percent", percent);
    app_bible_record_backup_draw();
  }
  ("SHOWN ON EVERY PASSAGE (human 2026-12-02: can the progress keep showing on other passages?): the progress is kept page-wide and drawn on every Back up button, so moving to another passage still shows it, and no second backup can start meanwhile.");
  let state = app_bible_record_backup_state();
  async function work() {
    property_set(state, "running", true);
    try {
      counts = await app_bible_record_drafts_upload_all(progress, checking);
    } finally {
      property_set(state, "running", false);
      property_set(state, "percent", 0);
      property_set(state, "said", "🔄 Back up all unsent videos");
      app_bible_record_backup_draw();
    }
  }
  await busy(backup_button, "⏳ Backing up the videos...", work);
  let backed_up = property_get(counts, "backed_up");
  let failed = property_get(counts, "failed");
  ("SAYS IT FINISHED, OUT OF HOW MANY (human 2026-12-22: after it finishes uploading, a message like all x of x videos uploaded successfully - so coming back later you know it finished). It stays until the page redraws, as when the passage changes or a video is recorded.");
  let v = String(backed_up);
  let sum = add(backed_up, failed);
  let v8 = String(sum);
  let said = text_combine_multiple([
    "✅ All ",
    v,
    " of ",
    v8,
    " videos backed up successfully",
  ]);
  if (greater_than(failed, 0)) {
    let v4 = String(failed);
    said = text_combine_multiple([
      "⚠️ ",
      v,
      " of ",
      v8,
      " videos backed up, ",
      v4,
      " failed - try again",
    ]);
  }
  property_set(state, "said", said);
  app_bible_record_backup_draw();
}
