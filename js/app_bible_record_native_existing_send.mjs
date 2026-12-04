import { arguments_assert } from "./arguments_assert.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { app_bible_record_native_blob_send } from "./app_bible_record_native_blob_send.mjs";
export async function app_bible_record_native_existing_send(existing_get) {
  "Hands the Android app the video a passage already has, so the pieces just recorded are joined after it (human 2026-12-04: several segments for the same passage). existing_get answers the video, or null when there is none. If it cannot be handed over, the app is told why and keeps its pieces rather than joining without it.";
  arguments_assert(arguments, 1);
  let native = window.love_record_native;
  function piece_send(base) {
    native.existing_piece(base);
  }
  try {
    native.existing_begin();
    let blob = await existing_get();
    if (null_not_is(blob)) {
      await app_bible_record_native_blob_send(blob, piece_send);
    }
    native.existing_end();
  } catch (e) {
    native.record_failed(e.message);
  }
}
