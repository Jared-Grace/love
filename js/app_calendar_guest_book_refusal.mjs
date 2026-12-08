import { arguments_assert } from "./arguments_assert.mjs";
import { property_get_or } from "./property_get_or.mjs";
export function app_calendar_guest_book_refusal(reason, pick_field) {
  arguments_assert(arguments, 2);
  ("What to tell a guest whose booking the server refused for reason: {field, words}. field is the part of the form to ring, or null.");
  let words = {
    unproven: "I have not seen your code yet. Open this page again to send it.",
    taken: "Someone just booked that time. Pick another.",
    not_open: "That time is no longer open. Pick another.",
    limit:
      "You already have the most upcoming meetings this host allows. To book another time, cancel one first.",
    rate: "Too many tries. Wait a minute and try again.",
    network: "No connection. Try again.",
  };
  let text = property_get_or(words, reason, "Could not book. Try again.");
  ("A refusal that names a part of the form rings that part the same way; the rest are said in red with nothing ringed.");
  let fields = {
    taken: pick_field,
    not_open: pick_field,
  };
  let field = property_get_or(fields, reason, null);
  let r = {
    field,
    words: text,
  };
  return r;
}
