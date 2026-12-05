import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_native_is } from "./app_bible_record_native_is.mjs";
import { app_bible_record_native_download_multiple } from "./app_bible_record_native_download_multiple.mjs";
import { html_video_blobs_speech_trim_join } from "./html_video_blobs_speech_trim_join.mjs";
import { html_blob_video_name } from "./html_blob_video_name.mjs";
import { html_blob_download } from "./html_blob_download.mjs";
export async function app_bible_record_download_multiple(blobs, name) {
  "$plain name";
  "Saves takes to the phone or computer as one video named name, in the order given, each cut down to its speaking. Inside the Android app the app cuts and saves them; anywhere else the browser does (human 2026-12-05: the website needs downloading too) - by playing them, so it takes as long as the reading.";
  "Called straight from the tap that asked for it, with nothing waited on first: the browser's way needs sound, which a phone lets start only straight after a tap.";
  arguments_assert(arguments, 2);
  if (app_bible_record_native_is()) {
    await app_bible_record_native_download_multiple(blobs, name);
    return;
  }
  let joined = await html_video_blobs_speech_trim_join(blobs);
  let named = html_blob_video_name(joined, name);
  html_blob_download(joined, named);
}
