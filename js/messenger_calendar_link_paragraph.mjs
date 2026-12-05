import { arguments_assert } from "./arguments_assert.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
export function messenger_calendar_link_paragraph(link) {
  "$plain link";
  arguments_assert(arguments, 1);
  ('The paragraph that hands somebody their own booking link, with the warning that it is theirs alone. Wording from the human, 2026-12-05: "Please use this link to schedule a time with me. This link is just for you. If you share this link with someone else, then they will be able to schedule and remove your meetings".');
  ("★ THE WARNING IS TRUE OF THE LINK AS BUILT: it carries a signed-in session for that one guest, so whoever opens it acts as them - booking, and cancelling what they booked.");
  let r = text_combine_multiple([
    "📅 Please use this link to schedule a time with me. This link is just for you. If you share it with someone else, they will be able to schedule and remove your meetings:\n",
    link,
  ]);
  return r;
}
