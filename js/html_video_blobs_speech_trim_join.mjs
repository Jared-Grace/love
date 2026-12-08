import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_audio_buffer_or_null } from "./html_audio_buffer_or_null.mjs";
import { not_equal } from "./not_equal.mjs";
import { audio_buffer_window_levels } from "./audio_buffer_window_levels.mjs";
import { video_speech_span_or_null } from "./video_speech_span_or_null.mjs";
import { html_video_items_join_fast_or_null } from "./html_video_items_join_fast_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { html_video_items_record } from "./html_video_items_record.mjs";
export async function html_video_blobs_speech_trim_join(blobs) {
  "$plain blobs";
  ("Recordings joined into one video in the order given, each cut down to its speaking - the near-silent stretch before the first word and after the last taken off - by the same rule the Android app cuts by. A recording with no voice to find is kept whole. Made without playing the recordings where the browser can (see ",
    fn_name("html_video_items_join_fast_or_null"),
    "); otherwise it takes as long as the speaking itself, because the browser makes the new video by playing the old ones.");
  ("THE SOUND IS SET GOING FIRST, before anything is waited on: a phone's browser lets sound start only straight after a tap, so this must be called straight from the tap that asked for the download.");
  arguments_assert(arguments, 1);
  let context = new (window.AudioContext || window.webkitAudioContext)();
  context.resume();
  try {
    let items = [];
    for (let blob of blobs) {
      let audio = await html_audio_buffer_or_null(context, blob);
      let span = null;
      if (not_equal(audio, null)) {
        let levels = audio_buffer_window_levels(audio, 50);
        span = video_speech_span_or_null(levels);
      }
      items.push({
        blob,
        audio,
        span,
      });
    }
    let joined = await html_video_items_join_fast_or_null(items);
    if (null_is(joined)) {
      joined = await html_video_items_record(context, items);
    }
    return joined;
  } finally {
    context.close();
  }
}
