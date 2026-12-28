import { app_g_verify_sign_in_ensure } from "./app_g_verify_sign_in_ensure.mjs";
import { g_verify_suggest_set_browser } from "./g_verify_suggest_set_browser.mjs";
import { g_verify_suggest_history_append_browser } from "./g_verify_suggest_history_append_browser.mjs";
import { g_verify_reviewed_set_browser } from "./g_verify_reviewed_set_browser.mjs";
import { app_g_verify_view_reviewed_badge_show } from "./app_g_verify_view_reviewed_badge_show.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_div } from "./html_div.mjs";
import { html_style_margin_top } from "./html_style_margin_top.mjs";
import { html_centered } from "./html_centered.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { html_clear } from "./html_clear.mjs";
import { html_p_text } from "./html_p_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { app_g_verify_view_draft_drop } from "./app_g_verify_view_draft_drop.mjs";
import { html_display_none } from "./html_display_none.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
export function app_g_verify_view_suggest_and_reviewed_bars({
  container,
  small_gap,
  suggest_area,
  chapter_code,
  verse,
  draft_key,
  base_key,
  value,
}) {
  arguments_assert(arguments, 1);
  ("the badge is held on an object rather than under a name of its own because two buttons share it: the one below writes it when the loop's answer comes back, and the Send button above reads it to hide a badge a fresh suggestion has superseded. A name would give each of them its own copy the moment these two halves were ever pulled apart; setting something on an object changes the one thing both are looking at, so they go on agreeing.");
  let reviewed = {};
  let suggest_bar = html_div(container);
  html_style_margin_top(suggest_bar, small_gap);
  html_centered(suggest_bar);
  async function on_suggest() {
    try {
      let value5 = html_value_get(suggest_area);
      await app_g_verify_sign_in_ensure(suggest_bar);
      await g_verify_suggest_set_browser(chapter_code, verse, value5);
      ("also record it in the per-passage history so it can be viewed later; non-fatal if it fails");
      try {
        await g_verify_suggest_history_append_browser(
          chapter_code,
          verse,
          value5,
        );
      } catch (ignore_hist) {
        ignore_hist;
      }
      html_clear(suggest_bar);
      let sent = html_p_text(suggest_bar, "Suggestion sent — I'll review it ✓");
      app_shared_text_deemphasized(sent);
      app_g_verify_view_draft_drop(draft_key, base_key);
      ("a fresh suggestion supersedes any prior reviewed-badge, so clear the marker and hide the badge until this new one is reviewed");
      try {
        await g_verify_reviewed_set_browser(chapter_code, "", "");
      } catch (ignore_clear) {
        ignore_clear;
      }
      if (reviewed.badge) {
        html_display_none(reviewed.badge);
      }
    } catch (failed) {
      html_clear(suggest_bar);
      let msg = html_p_text(suggest_bar, "Couldn't send — please try again.");
      app_shared_text_deemphasized(msg);
      app_shared_button(suggest_bar, "Send suggestion", on_suggest);
    }
  }
  app_shared_button(suggest_bar, "Send suggestion", on_suggest);
  ("compare two suggestions the way the READER sees them: line endings, trailing spaces and blank lines are formatting they cannot see on the page, so none of them may make an applied-as-sent suggestion look declined");
  ("did the loop apply the reviewer's last suggestion word for word? the saved lines ARE what Claude decided, so comparing them with the newest suggestion for this verse answers it — no extra state to write and nothing that can disagree with the page");
  ("show a badge if the loop has already reviewed a suggestion for this verse, so the reviewer knows it was seen and handled — and when the saved lines match what they sent, SAY that it was taken as sent, because accepted and declined are the two answers they are waiting for and the neutral wording cannot tell them apart");
  app_g_verify_view_reviewed_badge_show(
    chapter_code,
    verse,
    value,
    container,
    small_gap,
    reviewed,
  );
}
