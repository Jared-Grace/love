import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_native_blob_send } from "./app_bible_record_native_blob_send.mjs";
export async function app_bible_record_native_download_multiple(blobs, name) {
  "$plain name";
  "Hands takes to the Android app this page is running inside (android/record), which saves them to the phone's Downloads as one video named name - in the order given, each cut down to its speaking, the near-silent stretch before the first word and after the last taken off (human 2026-11-24: a chapter's takes joined, each trimmed by its sound). A page can hand the app only text, so each file goes over in base64 pieces; each piece is a whole number of three-byte groups, so it decodes on its own.";
  arguments_assert(arguments, 2);
  let native = window.love_record_native;
  native.download_begin(name);
  function piece_send(base) {
    native.download_piece(base);
  }
  for (let blob of blobs) {
    native.download_part();
    await app_bible_record_native_blob_send(blob, piece_send);
  }
  native.download_end();
}
