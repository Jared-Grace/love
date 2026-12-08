import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_field } from "./app_shared_field.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { equal } from "./equal.mjs";
export function app_calendar_guest_meet_where_draw(final_area, proof) {
  arguments_assert(arguments, 2);
  ("The proven guest is told where the meeting will be, in the number or link the host proved, so a wrong one is seen before booking; changing it is on the first screen, and means a new code.");
  let who_field = app_shared_field(final_area);
  html_div_text(
    who_field,
    "✅ " +
      (equal(proof.via, "messenger")
        ? "We meet on Facebook Messenger"
        : "We meet on WhatsApp: " + proof.whatsapp),
  );
}
