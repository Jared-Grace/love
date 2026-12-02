import { floor } from "./floor.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { firebase_auth_ensure } from "./firebase_auth_ensure.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { greater_than } from "./greater_than.mjs";
import { multiply_divide } from "./multiply_divide.mjs";
import { html_text_set } from "./html_text_set.mjs";
import { app_shared_color_green } from "./app_shared_color_green.mjs";
import { html_style_assign } from "./html_style_assign.mjs";
import { app_bible_record_drafts_upload_all } from "./app_bible_record_drafts_upload_all.mjs";
import { property_get } from "./property_get.mjs";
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
    let said = text_combine_multiple([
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
      said = text_combine_multiple([said, " ", v5, "%"]);
    }
    html_text_set(backup_button, said);
    let bar = app_shared_color_green();
    let v6 = String(percent);
    html_style_assign(backup_button, {
      "background-image": text_combine_multiple([
        "linear-gradient(",
        bar,
        ", ",
        bar,
        ")",
      ]),
      "background-repeat": "no-repeat",
      "background-position": "left bottom",
      "background-size": text_combine_multiple([v6, "% 4px"]),
    });
  }
  async function work() {
    counts = await app_bible_record_drafts_upload_all(progress);
  }
  await busy(backup_button, "⏳ Backing up the videos...", work);
  html_style_assign(backup_button, {
    "background-image": "none",
  });
  let backed_up = property_get(counts, "backed_up");
  let failed = property_get(counts, "failed");
  let v = String(backed_up);
  let said = text_combine_multiple(["✅ ", v, " backed up"]);
  if (greater_than(failed, 0)) {
    let v4 = String(failed);
    said = text_combine_multiple([said, ", ", v4, " failed - try again"]);
  }
  html_text_set(backup_button, said);
}
