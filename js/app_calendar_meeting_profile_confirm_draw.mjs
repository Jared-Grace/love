import { arguments_assert } from "./arguments_assert.mjs";
import { html_a_href_text_new_tab } from "./html_a_href_text_new_tab.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_text_deemphasized } from "./app_shared_text_deemphasized.mjs";
import { html_input_text } from "./html_input_text.mjs";
import { app_shared_input_style } from "./app_shared_input_style.mjs";
import { html_value_set } from "./html_value_set.mjs";
import { app_calendar_meetings_profile_confirm } from "./app_calendar_meetings_profile_confirm.mjs";
import { app_shared_button_green } from "./app_shared_button_green.mjs";
export function app_calendar_meeting_profile_confirm_draw({
  card,
  meeting,
  status,
  key,
  box,
  link,
  on_change,
  empty_shown,
}) {
  arguments_assert(arguments, 1);
  ("The guest typed their own profile link when booking; it is shown to open and filled in below, so the host confirms as it is when the code came from that profile, or pastes the real sender's link when it did not.");
  if (meeting.profile_url) {
    html_a_href_text_new_tab(
      card,
      meeting.profile_url,
      "Open the profile they gave",
    );
  }
  let profile_hint = html_div_text(
    card,
    "When the code arrives, check the link below is the profile that sent it, then Confirm:",
  );
  app_shared_text_deemphasized(profile_hint);
  let profile = html_input_text(card, "facebook.com/their.name");
  app_shared_input_style(profile);
  if (meeting.profile_url) {
    html_value_set(profile, meeting.profile_url);
  }
  async function profile_confirm() {
    let r = await app_calendar_meetings_profile_confirm({
      meeting,
      profile,
      key,
      status,
      box,
      link,
      on_change,
      empty_shown,
    });
    return r;
  }
  app_shared_button_green(card, "Confirm", profile_confirm);
}
