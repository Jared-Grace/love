import { arguments_assert } from "./arguments_assert.mjs";
import { giveaway_archive_send_waits } from "./giveaway_archive_send_waits.mjs";
import { list_take } from "./list_take.mjs";
import { sleep_seconds } from "./sleep_seconds.mjs";
import { ebible_chapter_verses_storage_outcome } from "./ebible_chapter_verses_storage_outcome.mjs";
import { not } from "./not.mjs";
export async function ebible_chapter_verses_storage_outcome_patient(
  bible_folder,
  chapter_code,
) {
  arguments_assert(arguments, 2);
  ("$plain bible_folder");
  ("$plain chapter_code");
  ("Asks one bible for one chapter, and asks again after a wait whenever the answer is that it could not be told - until it is told, or the waits run out. Answers in the same three-way shape as the single ask.");
  ("★ ONLY UNREACHABLE IS ASKED AGAIN. A chapter that is not there will not appear by waiting, so that answer is handed straight back; an ask that got no answer is about the run and not the bible, and the same ask a few minutes later usually reads in full.");
  ("The waits are the first few of the archive sender's, about nine minutes in all: long enough to ride out a drop in the connection, short enough that a psalm whose words truly cannot be read costs one psalm's wait rather than half an hour.");
  let waits_whole = giveaway_archive_send_waits();
  let waits = list_take(waits_whole, 7);
  let outcome = null;
  for (let wait of waits) {
    await sleep_seconds(wait);
    outcome = await ebible_chapter_verses_storage_outcome(
      bible_folder,
      chapter_code,
    );
    if (not(outcome.unreachable)) {
      break;
    }
  }
  return outcome;
}
