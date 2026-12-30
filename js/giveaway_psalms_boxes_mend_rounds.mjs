import { arguments_assert } from "./arguments_assert.mjs";
import { number_from_text } from "./number_from_text.mjs";
import { giveaway_psalms_chapters_uploaded } from "./giveaway_psalms_chapters_uploaded.mjs";
import { list_size } from "./list_size.mjs";
import { giveaway_archive_send_waits } from "./giveaway_archive_send_waits.mjs";
import { list_last } from "./list_last.mjs";
import { range_1 } from "./range_1.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
import { giveaway_psalms_boxes_mend } from "./giveaway_psalms_boxes_mend.mjs";
import { catch_message_async } from "./catch_message_async.mjs";
import { property_get } from "./property_get.mjs";
import { list_add } from "./list_add.mjs";
import { add } from "./add.mjs";
import { list_map_property } from "./list_map_property.mjs";
import { greater_than } from "./greater_than.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { not } from "./not.mjs";
export async function giveaway_psalms_boxes_mend_rounds(folder_media, rounds) {
  arguments_assert(arguments, 2);
  ("$plain folder_media");
  ("$plain rounds");
  ("Mends the given-away psalm boxes again and again, with a rest between, until every box that has gone out is either proven whole or found empty - or the rounds run out. Answers with one short line per round.");
  ("★ ROUNDS RATHER THAN ONE LONG MEND, BECAUSE THE CONNECTION TO THE HOST GOES AWAY FOR LONGER THAN ANY SINGLE SEND WILL WAIT. Each mend sends what it can and stops a box at the first file the host never answered for; a file already in place is never sent again, so a later round picks up where the earlier one stopped. Measured over four mends in a row: each one moved a few files and then sat out an outage.");
  ("An empty box is counted as finished here because the mend leaves it alone on purpose - the whole of it is the sender's work. Counting it as unfinished would spend every round on a box no round can fill.");
  ("The rest between rounds is the longest of the archive sender's waits, so an outage that outlasted one round's patience gets that much more time to pass before the next.");
  let count = number_from_text(rounds);
  let uploaded = await giveaway_psalms_chapters_uploaded();
  let uploaded_count = list_size(uploaded);
  let waits = giveaway_archive_send_waits();
  let rest = list_last(waits);
  let lines = [];
  let finished_is = false;
  for (let round_number of range_1(count)) {
    if (finished_is) {
      break;
    }
    if (greater_than(round_number, 1)) {
      await sleep_seconds(rest);
    }
    async function lambda() {
      let mend_answer = await giveaway_psalms_boxes_mend(folder_media);
      return mend_answer;
    }
    let caught = await catch_message_async(lambda);
    let answered = property_get(caught, "ok");
    if (not(answered)) {
      list_add(lines, {
        round: round_number,
        threw: property_get(caught, "message"),
      });
      continue;
    }
    let done = property_get(caught, "value");
    let settled = add(done.whole_known_count, done.whole_box_count);
    finished_is = greater_than_equal(settled, uploaded_count);
    list_add(lines, {
      round: round_number,
      whole_known_count: done.whole_known_count,
      empty_count: done.whole_box_count,
      mended: list_map_property(done.mended, "chapter"),
      failed: list_map_property(done.failed, "chapter"),
      unanswered_after: done.unanswered_after,
      finished: finished_is,
    });
  }
  let out = {
    uploaded_count,
    finished: finished_is,
    lines,
  };
  return out;
}
