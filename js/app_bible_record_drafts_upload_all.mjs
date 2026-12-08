import { list_get_property } from "./list_get_property.mjs";
import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { indexeddb_database_open } from "./indexeddb_database_open.mjs";
import { indexeddb_get_all_backend } from "./indexeddb_get_all_backend.mjs";
import { property_get } from "./property_get.mjs";
import { text_ends_with } from "./text_ends_with.mjs";
import { list_filter } from "./list_filter.mjs";
import { list_size } from "./list_size.mjs";
import { text_includes } from "./text_includes.mjs";
import { subtract } from "./subtract.mjs";
import { text_combine_multiple } from "./text_combine_multiple.mjs";
import { app_bible_record_draft_path_of } from "./app_bible_record_draft_path_of.mjs";
import { list_map } from "./list_map.mjs";
import { app_bible_record_drafts_stored_sizes } from "./app_bible_record_drafts_stored_sizes.mjs";
import { list_get } from "./list_get.mjs";
import { null_is } from "./null_is.mjs";
import { equal } from "./equal.mjs";
import { firebase_upload_blob_browser_progress } from "./firebase_upload_blob_browser_progress.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { null_not_is } from "./null_not_is.mjs";
export async function app_bible_record_drafts_upload_all(progress) {
  "Backs up every take kept on this phone and not sent yet - every project, every chapter - to storage as a draft (human 2026-11-25: a sync button for all videos, not just the current chapter), and answers {backed_up, failed} counts. Each draft goes beside where its take would go once sent, read off the key it is kept under, so a take from another project lands in that project and not the one chosen now. The caller signs in first.";
  "progress is told (finished, total) before the first upload and after each one (human 2026-12-01: the button said Backing up the videos... and nothing else, so a slow backup and a stuck one looked the same).";
  arguments_assert(arguments, 1);
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  async function open() {
    let db = await indexeddb_database_open(name, store);
    return db;
  }
  let records = await indexeddb_get_all_backend(open, store);
  let backed_up = 0;
  let failed = 0;
  let kept_ending = ".take";
  function kept(record) {
    let key = property_get(record, "key");
    let b = text_ends_with(key, kept_ending);
    return b;
  }
  let takes = list_filter(records, kept);
  let total = list_size(takes);
  ("progress is also told (sent, size) in bytes of the video going up now, and 0, 0 between videos (human 2026-12-02: a thin bar of how much of the video has gone up).");
  progress(0, total, 0, 0);
  function path_of(record) {
    let key = property_get(record, "key");
    let taken = property_get(record, "value");
    let mp = text_includes(taken.type, "mp4");
    let extension = mp ? "mp4" : "webm";
    let difference = subtract(key.length, kept_ending.length);
    let bare = key.slice(0, difference);
    let sent_path = text_combine_multiple([bare, ".", extension]);
    let path = app_bible_record_draft_path_of(sent_path);
    return path;
  }
  let paths = list_map(takes, path_of);
  ("A TAKE ALREADY THERE IS SKIPPED (human 2026-12-01: 0 of 351 for minutes - every press sent every take again, and each is a large video). Storage is asked how big its copy is, which costs a moment, and a copy the same size as the take is counted as backed up without sending it. Each take backs itself up when it is recorded, so most are usually there already. Same size, not merely present: a copy cut short by a lost connection is sent again. Every take's size is asked before any is sent, several at a time, so the waits overlap rather than queue (human 2026-12-08).");
  let sizes = await app_bible_record_drafts_stored_sizes(paths);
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
