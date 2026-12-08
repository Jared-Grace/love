import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_api_call } from "./calendar_api_call.mjs";
import { html_loading } from "./html_loading.mjs";
export async function app_calendar_guest_book_send(
  slug,
  zone,
  chosen,
  weekly,
  proof,
  key,
) {
  arguments_assert(arguments, 6);
  ("Books the chosen time with the host, under the shared loading cover, and answers the server's reply.");
  ('The shared loading cover sits over the page while the booking goes through (human: "maybe while booking show loading?"), so a second press can\'t send it twice.');
  let book_body = {
    host: slug,
    timezone: zone,
    day: chosen.day,
    start_minute: chosen.start_minute,
    weekly,
    via: proof.via,
  };
  async function book_send() {
    let r = await calendar_api_call("POST", "book", book_body, key);
    return r;
  }
  let booked = await html_loading(book_send);
  return booked;
}
