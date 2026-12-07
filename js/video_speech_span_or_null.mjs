import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { float_list_quiet_level } from "./float_list_quiet_level.mjs";
import { multiply } from "./multiply.mjs";
import { math_max } from "./math_max.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { list_true_run_first } from "./list_true_run_first.mjs";
import { list_true_run_last_end } from "./list_true_run_last_end.mjs";
import { subtract } from "./subtract.mjs";
import { math_min } from "./math_min.mjs";
export function video_speech_span_or_null(levels) {
  "$plain levels";
  ("Where the speaking starts and ends in a recording, given its loudness per 50 ms window (",
    fn_name("audio_window_levels"),
    "), with a little kept either side, as {start_ms, end_ms}; null when there is no voice to find. The laptop twin of ",
    fn_name("video_speech_span_or_null"),
    " in android/shared_camera/.../VideoSpeechTrim.kt - the same rule and the same numbers, so a chapter joined here is cut where the phone's Download cuts it. Every reason for every number is written beside it there; change both or neither.");
  arguments_assert(arguments, 1);
  let window_ms = 50;
  let share_of_loudest = 0.05;
  let pad_ms = 300;
  let run_windows = 4;
  let over_room = 2;
  let loudest_floor = 0.01;
  if (equal(levels.length, 0)) {
    return null;
  }
  let loudest = Math.max(...levels);
  if (less_than(loudest, loudest_floor)) {
    return null;
  }
  let room = float_list_quiet_level(levels);
  let a = multiply(loudest, share_of_loudest);
  let b = multiply(room, over_room);
  let line = math_max(a, b);
  function lambda3(v) {
    let ge = greater_than_equal(v, line);
    return ge;
  }
  let loud = levels.map(lambda3);
  let first = list_true_run_first(loud, run_windows);
  if (equal(first, -1)) {
    first = levels.findIndex(lambda3);
  }
  let last = list_true_run_last_end(loud, run_windows);
  if (equal(last, -1)) {
    last = levels.findLastIndex(lambda3);
  }
  let total_ms = multiply(levels.length, window_ms);
  let left = multiply(first, window_ms);
  let b3 = subtract(left, pad_ms);
  let start_ms = math_max(0, b3);
  let end_ms = math_min(total_ms, multiply(last + 1, window_ms) + pad_ms);
  let r = {
    start_ms,
    end_ms,
  };
  return r;
}
