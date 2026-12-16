import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_project } from "./app_bible_record_project.mjs";
import { not } from "./not.mjs";
import { app_bible_record_takes_indexeddb_name } from "./app_bible_record_takes_indexeddb_name.mjs";
import { app_bible_record_takes_indexeddb_store } from "./app_bible_record_takes_indexeddb_store.mjs";
import { app_bible_record_take_kept_key } from "./app_bible_record_take_kept_key.mjs";
import { app_bible_record_take_done_key_of } from "./app_bible_record_take_done_key_of.mjs";
import { indexeddb_key_get_or_null } from "./indexeddb_key_get_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { firebase_auth_user_or_null } from "./firebase_auth_user_or_null.mjs";
import { app_bible_record_clip_path_extension } from "./app_bible_record_clip_path_extension.mjs";
import { app_bible_record_draft_path_of } from "./app_bible_record_draft_path_of.mjs";
import { firebase_download_blob_browser_or_null } from "./firebase_download_blob_browser_or_null.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { indexeddb_key_put } from "./indexeddb_key_put.mjs";
export async function app_bible_record_take_draft_or_null(
  chapter_code,
  verse_numbers,
) {
  "$plain chapter_code";
  "The backup of an unsent take whose video was taken off the phone to free room, fetched from storage and kept on the phone again, or null (human 2026-12-16: delete videos locally that have already been uploaded). Only the owner, signed in, can read a backup.";
  "LOOKED FOR ONLY WHERE THE PHONE REMEMBERS FREEING ONE: every other passage would cost two trips to storage on every opening, to find nothing.";
  arguments_assert(arguments, 2);
  let project = app_bible_record_project();
  if (not(project)) {
    return null;
  }
  let name = app_bible_record_takes_indexeddb_name();
  let store = app_bible_record_takes_indexeddb_store();
  let key = app_bible_record_take_kept_key(chapter_code, verse_numbers);
  let done_key = app_bible_record_take_done_key_of(key);
  let done = await indexeddb_key_get_or_null(name, store, done_key);
  if (null_is(done)) {
    return null;
  }
  let user = await firebase_auth_user_or_null();
  if (null_is(user)) {
    return null;
  }
  for (let extension of ["mp4", "webm"]) {
    let sent_path = app_bible_record_clip_path_extension(
      chapter_code,
      verse_numbers,
      extension,
    );
    let path = app_bible_record_draft_path_of(sent_path);
    let blob = await firebase_download_blob_browser_or_null(path);
    if (null_not_is(blob)) {
      ("Kept under the unsent take's own key, not through the call that keeps a new take, which would back it up again.");
      await indexeddb_key_put(name, store, key, blob);
      return blob;
    }
  }
  return null;
}
