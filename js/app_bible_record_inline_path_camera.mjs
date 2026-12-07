import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_button_wide } from "./app_shared_button_wide.mjs";
import { app_bible_record_native_is } from "./app_bible_record_native_is.mjs";
import { each } from "./each.mjs";
import { html_display_none } from "./html_display_none.mjs";
import { html_div } from "./html_div.mjs";
import { html_flex_row_center } from "./html_flex_row_center.mjs";
import { app_shared_button } from "./app_shared_button.mjs";
import { text_combine } from "./text_combine.mjs";
import { emoji_font_larger } from "./emoji_font_larger.mjs";
import { emoji_font_smaller } from "./emoji_font_smaller.mjs";
import { app_bible_record_band_share_step } from "./app_bible_record_band_share_step.mjs";
import { app_bible_record_inline_path_camera_show } from "./app_bible_record_inline_path_camera_show.mjs";
import { app_bible_record_inline_path_start } from "./app_bible_record_inline_path_start.mjs";
import { app_bible_record_inline_path_finish } from "./app_bible_record_inline_path_finish.mjs";
export function app_bible_record_inline_path_camera({
  buttons,
  held,
  playback_element,
  playback,
  entry,
  refreshes,
  chapter_code,
  verse_numbers,
  problem,
  project_ensure,
  camera_element,
  canvas,
  canvas_element,
}) {
  "The recorder's camera buttons - show camera, record, stop - each wired to its step, and handed back so the redraw can fade them. held is the record every piece of the recorder shares, so a press of Stop here is seen by the camera loop while it waits.";
  arguments_assert(arguments, 1);
  ("A PREVIEW COMES FIRST (asked for by the human 2026-11-23): the camera opens on its own button and shows the very frame that will be recorded - picture, fit and text band - so the face and the light are set right before a take starts, rather than discovered on playback.");
  let camera_button = app_shared_button_wide(
    buttons,
    "📷 Show camera",
    camera_show,
  );
  let record_button = app_shared_button_wide(buttons, "", record);
  let stop_button = app_shared_button_wide(
    buttons,
    "⏹️ Stop recording",
    finish,
  );
  ("IN THE APP NO RECORD OR STOP: the Android app records on its own camera screen, which has Record and Stop of its own, so here they could only ever be faded.");
  if (app_bible_record_native_is()) {
    each([record_button, stop_button], html_display_none);
  }
  ("THE WORDS' SIZE, AS A PAIR OF BUTTONS (asked 2026-12-07: a button pair to make the size larger or smaller, adjusting the global size so future passages occupy the same space). Each press makes the band the words fill a little taller or shorter, kept for every passage after; on a phone's browser the camera's picture shows the change at once, and in the Android app it shows the next time the camera opens. REJECTED: pressing and dragging on the words themselves (also asked) - on the Android app the words are on the camera screen, which the page does not draw, and a drag on a page also scrolls it.");
  let size_row = html_div(buttons);
  html_flex_row_center(size_row);
  ("THE SAME PICTURES, IN THE SAME ORDER, AS EVERY APP'S TEXT SIZE PAIR (human 2026-12-07: reuse the emoji for font size in settings), so a reader who has met one knows the other. The words differ on purpose: these size the words on the video, not the page's writing.");
  let left = emoji_font_larger();
  let text = text_combine(left, " Bigger words");
  app_shared_button(size_row, text, bigger);
  let left2 = emoji_font_smaller();
  let text2 = text_combine(left2, " Smaller words");
  app_shared_button(size_row, text2, smaller);
  function smaller() {
    app_bible_record_band_share_step(-0.05);
  }
  function bigger() {
    app_bible_record_band_share_step(0.05);
  }
  async function camera_show() {
    await app_bible_record_inline_path_camera_show({
      held,
      playback_element,
      playback,
      entry,
      refreshes,
      chapter_code,
      verse_numbers,
      problem,
      project_ensure,
      camera_element,
      canvas,
      canvas_element,
    });
  }
  function record() {
    project_ensure(start);
  }
  function start() {
    app_bible_record_inline_path_start(held, canvas_element, entry, refreshes);
  }
  async function finish() {
    await app_bible_record_inline_path_finish({
      held,
      canvas,
      playback,
      entry,
      refreshes,
      chapter_code,
      verse_numbers,
    });
  }
  let r = {
    camera_button,
    record_button,
    stop_button,
  };
  return r;
}
