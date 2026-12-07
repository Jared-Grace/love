import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_frame_size } from "./app_bible_record_frame_size.mjs";
import { property_get } from "./property_get.mjs";
import { multiply } from "./multiply.mjs";
import { app_bible_record_band_share } from "./app_bible_record_band_share.mjs";
import { app_bible_record_text_layout_band } from "./app_bible_record_text_layout_band.mjs";
import { text_empty_not_is } from "./text_empty_not_is.mjs";
import { date_now_milliseconds } from "./date_now_milliseconds.mjs";
import { app_bible_record_native_existing_send } from "./app_bible_record_native_existing_send.mjs";
import { json_to } from "./json_to.mjs";
export function app_bible_record_native_open({
  reference,
  text,
  key,
  have,
  existing_get,
  done,
}) {
  "SEVERAL PIECES CAN MAKE ONE PASSAGE'S VIDEO (human 2026-12-04: save and close, or just save and the camera stays open to record another segment of the same passage). The app keeps the pieces under key and joins them when its camera closes, after the video existing_get answers; have is whether the passage already shows one, so the app can offer Record more and Start over.";
  "Hands the recording to the Android app this page is running inside (android/record), which opens the camera upright and whole - something a phone's browser would not do (human 2026-11-23: no way to make the phone camera vertical and large?). The page still lays out the words, with the same layout the canvas uses, and the app only paints the lines it is given, so there is one layout, written once, here.";
  "When the take is done the app calls back; the recording is then fetched from the app at its own path on this page's address, and done is handed the recording and an empty message, or nothing and why.";
  arguments_assert(arguments, 1);
  let native = window.love_record_native;
  ("WHILE THE LAST VIDEO IS STILL SAVING THE CAMERA DOES NOT OPEN (human 2026-12-04: one piece seemed slower to save, so the app closes its camera at once and saves behind it). Asked before anything is handed over, because opening repoints the callbacks below at this passage, and the saving one still needs them.");
  if ("saving_is" in native && native.saving_is()) {
    done(null, "Still saving the last video. Try again in a moment.");
    return;
  }
  let canvas = document.createElement("canvas");
  let ctx = canvas.getContext("2d");
  let size = app_bible_record_frame_size();
  let width = property_get(size, "width");
  let height = property_get(size, "height");
  ("THE WORDS FILL A FIXED BAND ACROSS THE TOP (human 2026-11-24: the overlay always the same size, its letters adjusting to fit): every take then looks alike, whatever the passage's length. How tall the band is - 40% of the height at first - is the one setting the size buttons change, and it holds for every passage after.");
  let right = app_bible_record_band_share();
  let band = multiply(height, right);
  let layout = app_bible_record_text_layout_band(ctx, width, text, band);
  let message = {
    key,
    have,
    reference,
    width,
    margin: property_get(layout, "margin"),
    size: property_get(layout, "size"),
    lines: property_get(layout, "lines"),
    reference_size: property_get(layout, "reference_size"),
    line_height: property_get(layout, "line_height"),
    band: property_get(layout, "band"),
  };
  async function finished(why) {
    if (text_empty_not_is(why)) {
      done(null, why);
      return;
    }
    ("A VIDEO THAT COULD NOT BE KEPT IS SAID TO THE APP, which then keeps its pieces to try again. Once the video is kept the app no longer listens, so a failed backup after that loses nothing.");
    try {
      let response = await fetch(
        "/__native/take.mp4?t=" + date_now_milliseconds(),
      );
      let blob = await response.blob();
      await done(blob, "");
    } catch (e) {
      if ("record_failed" in native) {
        native.record_failed(e.message);
      }
      throw e;
    }
  }
  async function existing_send() {
    await app_bible_record_native_existing_send(existing_get);
  }
  window.love_record_native_existing = existing_send;
  window.love_record_native_done = finished;
  let json = json_to(message);
  native.record_open(json);
}
