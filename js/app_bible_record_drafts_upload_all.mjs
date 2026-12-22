import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_records } from "./app_bible_record_takes_records.mjs";
import { app_bible_record_takes_records_ending } from "./app_bible_record_takes_records_ending.mjs";
import { list_size } from "./list_size.mjs";
import { list_map } from "./list_map.mjs";
import { app_bible_record_take_record_draft_path } from "./app_bible_record_take_record_draft_path.mjs";
import { app_bible_record_drafts_stored_sizes_progress } from "./app_bible_record_drafts_stored_sizes_progress.mjs";
import { less_than } from "./less_than.mjs";
import { list_get_property } from "./list_get_property.mjs";
import { list_get } from "./list_get.mjs";
import { null_is } from "./null_is.mjs";
import { property_get } from "./property_get.mjs";
import { equal } from "./equal.mjs";
import { firebase_upload_blob_browser_progress } from "./firebase_upload_blob_browser_progress.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { null_not_is } from "./null_not_is.mjs";
export async function app_bible_record_drafts_upload_all(progress, checking) {
  "Backs up every take kept on this phone and not sent yet - every project, every chapter - to storage as a draft (human 2026-11-25: a sync button for all videos, not just the current chapter), and answers {backed_up, failed} counts. Each draft goes beside where its take would go once sent, read off the key it is kept under, so a take from another project lands in that project and not the one chosen now. The caller signs in first.";
  "progress is told (finished, total) before the first upload and after each one (human 2026-12-01: the button said Backing up the videos... and nothing else, so a slow backup and a stuck one looked the same).";
  "checking is told (finished, total) as storage answers whether each take is already there, before any is sent (human 2026-12-22: backing up 934 took a while before video 844 was being backed up - can it show progress before it uploads?).";
  arguments_assert(arguments, 2);
  let records = await app_bible_record_takes_records();
  let backed_up = 0;
  let failed = 0;
  let takes = app_bible_record_takes_records_ending(records, ".take");
  let total = list_size(takes);
  ("progress is also told (sent, size) in bytes of the video going up now, and 0, 0 between videos (human 2026-12-02: a thin bar of how much of the video has gone up).");
  progress(0, total, 0, 0);
  let paths = list_map(takes, app_bible_record_take_record_draft_path);
  ("A TAKE ALREADY THERE IS SKIPPED (human 2026-12-01: 0 of 351 for minutes - every press sent every take again, and each is a large video). Storage is asked how big its copy is, which costs a moment, and a copy the same size as the take is counted as backed up without sending it. Each take backs itself up when it is recorded, so most are usually there already. Same size, not merely present: a copy cut short by a lost connection is sent again. Every take's size is asked before any is sent, several at a time, so the waits overlap rather than queue (human 2026-12-08).");
  let sizes = await app_bible_record_drafts_stored_sizes_progress(
    paths,
    checking,
  );
  for (let index = 0; less_than(index, total); index++) {
    let taken = list_get_property(takes, index, "value");
    let path = list_get(paths, index);
    let answer = list_get(sizes, index);
    async function upload() {
      if (null_is(answer)) {
        return null;
      }
      let stored = property_get(answer, "stored");
      if (equal(stored, taken.size)) {
        return true;
      }
      function sending(sent, size) {
        progress(backed_up + failed, total, sent, size);
      }
      await firebase_upload_blob_browser_progress(path, taken, sending);
      return true;
    }
    let done = await catch_null_async(upload);
    if (null_not_is(done)) {
      backed_up += 1;
    } else {
      failed += 1;
    }
    progress(backed_up + failed, total, 0, 0);
  }
  let r = {
    backed_up,
    failed,
  };
  return r;
}
