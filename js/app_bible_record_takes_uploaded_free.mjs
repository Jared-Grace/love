import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_records } from "./app_bible_record_takes_records.mjs";
import { app_bible_record_take_record_free } from "./app_bible_record_take_record_free.mjs";
import { app_bible_record_takes_records_ending } from "./app_bible_record_takes_records_ending.mjs";
import { list_map } from "./list_map.mjs";
import { app_bible_record_take_record_draft_path } from "./app_bible_record_take_record_draft_path.mjs";
import { app_bible_record_drafts_stored_sizes } from "./app_bible_record_drafts_stored_sizes.mjs";
import { list_size } from "./list_size.mjs";
import { less_than } from "./less_than.mjs";
import { list_get } from "./list_get.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
export async function app_bible_record_takes_uploaded_free() {
  "Takes off the phone every video that is safely in storage - every project, every chapter - and answers {freed, bytes}: how many went and how much room they held (human 2026-12-16: settings should have a button to delete videos locally that have already been uploaded). Each passage is remembered as recorded, so the lists stay green, and opening it fetches its video from storage again. The caller signs in first.";
  "A KEPT TAKE GOES ONLY WHEN STORAGE HOLDS A BACKUP THE SAME SIZE - the same test Back up uses to skip one - so a backup cut short by a lost connection, or none at all, keeps the phone's copy. A sent take's copy here is only ever a copy of what storage holds, so it always goes.";
  arguments_assert(arguments, 0);
  let records = await app_bible_record_takes_records();
  let freed = 0;
  let bytes = 0;
  async function free(record) {
    let size = await app_bible_record_take_record_free(record);
    freed += 1;
    bytes += size;
  }
  let sents = app_bible_record_takes_records_ending(records, ".sent");
  for (let record of sents) {
    await free(record);
  }
  let takes = app_bible_record_takes_records_ending(records, ".take");
  let paths = list_map(takes, app_bible_record_take_record_draft_path);
  let sizes = await app_bible_record_drafts_stored_sizes(paths);
  let total = list_size(takes);
  for (let index = 0; less_than(index, total); index++) {
    let record = list_get(takes, index);
    let answer = list_get(sizes, index);
    if (null_is(answer)) {
      continue;
    }
    let stored = property_get(answer, "stored");
    let taken = property_get(record, "value");
    if (equal(stored, taken.size)) {
      await free(record);
    }
  }
  let r = {
    freed,
    bytes,
  };
  return r;
}
