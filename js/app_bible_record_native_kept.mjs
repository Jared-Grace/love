import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { app_bible_record_native_is } from "./app_bible_record_native_is.mjs";
export function app_bible_record_native_kept() {
  "Tells the Android app that the video it handed over is kept, so it can let go of the pieces it was joined from and close its camera. Nothing to tell in a browser, or in an older app, which has no pieces.";
  arguments_assert(arguments, 0);
  let b = app_bible_record_native_is();
  if (not(b)) {
    return;
  }
  let native = window.love_record_native;
  if ("record_kept" in native) {
    native.record_kept();
  }
}
