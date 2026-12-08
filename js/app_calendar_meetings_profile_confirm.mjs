import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_value_get } from "./html_value_get.mjs";
import { not } from "./not.mjs";
import { property_get_or } from "./property_get_or.mjs";
import { html_text_content_set } from "./html_text_content_set.mjs";
import { app_calendar_meetings } from "./app_calendar_meetings.mjs";
export async function app_calendar_meetings_profile_confirm({
  meeting,
  profile,
  key,
  status,
  box,
  link,
  on_change,
  empty_shown,
}) {
  arguments_assert(arguments, 1);
  let sent = await calendar_api_call(
    "POST",
    "confirm",
    {
      via: "messenger",
      code: meeting.code,
      profile: html_value_get(profile),
    },
    key,
  );
  if (not(sent.body.ok)) {
    let words = {
      profile: "Paste a Facebook or Messenger profile link.",
      no_code: "That code is not waiting any more.",
    };
    let text = property_get_or(
      words,
      sent.body.reason,
      "Could not confirm. Try again.",
    );
    html_text_content_set(status, text);
    return;
  }
  await app_calendar_meetings(box, key, link, on_change, empty_shown);
}
