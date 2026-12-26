import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_archive_send_waits } from "./giveaway_archive_send_waits.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
import { http_answer } from "./http_answer.mjs";
import { error_text_with_causes } from "./error_text_with_causes.mjs";
import { giveaway_archive_status_again_is } from "./giveaway_archive_status_again_is.mjs";
import { not_equal } from "./not_equal.mjs";
import { equal } from "./equal.mjs";
import { not } from "./not.mjs";
export async function giveaway_archive_ask_patient(url, options) {
  arguments_assert(arguments, 2);
  ("$plain url");
  ("$plain options");
  ("Asks archive.org one thing, and asks again after a wait whenever the connection drops or the host says it is busy, until it answers or the waits run out.");
  ("Small asks are what make a weak connection survivable: when one drops, only that one ask is lost and repeated, never the asks that already got through. So this is the patience for one piece of a file, not for a whole file.");
  let waits = giveaway_archive_send_waits();
  let answered = null;
  let threw_why = null;
  let tried = 0;
  for (let wait of waits) {
    await sleep_seconds(wait);
    tried = tried + 1;
    answered = null;
    threw_why = null;
    try {
      answered = await http_answer(url, options);
    } catch (e) {
      threw_why = error_text_with_causes(e);
    }
    if (not_equal(answered, null)) {
      let again_is = giveaway_archive_status_again_is(answered.status);
      if (not(again_is)) {
        break;
      }
    }
  }
  let status = equal(answered, null) ? null : answered.status;
  let r = {
    answered: answered,
    status: status,
    ok: equal(status, 200),
    tried: tried,
    threw_why: threw_why,
  };
  return r;
}
