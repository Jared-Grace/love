import { fn_name } from "./fn_name.mjs";
import { floor } from "./floor.mjs";
import { math_max } from "./math_max.mjs";
import { math_min } from "./math_min.mjs";
import { equal } from "./equal.mjs";
import { less_than } from "./less_than.mjs";
import { greater_than } from "./greater_than.mjs";
import { subtract } from "./subtract.mjs";
import { divide } from "./divide.mjs";
import { multiply } from "./multiply.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function audio_speech_span_or_null(levels, window_ms) {
  "$plain levels";
  "$plain window_ms";
  "Where the speaking starts and ends in a recording, as {start_ms, end_ms} with a little kept either side, from its loudness measured in windows of window_ms each (0 to 1, in order); null when there is no voice to find.";
  ("THE SAME RULE THE ANDROID APP CUTS BY (android/shared_camera VideoSpeechTrim.kt, ",
    fn_name("video_speech_span_or_null"),
    "), so a video trimmed on the website ends where the app's would (human 2026-12-05: the website needs downloading, trimmed). Its numbers and their reasons live there: a window speaks when it is at least 5% of the loudest and twice the room's hum, the hum being the quietest fifth; only a run of 4 windows counts, so a tap on Stop is not a word; 300 ms is kept either side; and a recording whose loudest window is under 0.01 holds no voice.");
  arguments_assert(arguments, 2);
  let size = levels.length;
  if (equal(size, 0)) {
    return null;
  }
  let loudest = Math.max(...levels);
  if (less_than(loudest, 0.01)) {
    return null;
  }
  function lambda(level) {
    let g = greater_than(level, 0);
    return g;
  }
  function lambda2(a, b) {
    let difference = subtract(a, b);
    return difference;
  }
  let heard = levels.filter(lambda).sort(lambda2);
  let p = divide(heard.length, 5);
  let room = equal(heard.length, 0) ? 0 : heard[floor(p)];
  let a2 = multiply(loudest, 0.05);
  let b2 = multiply(room, 2);
  let line = math_max(a2, b2);
  function lambda3(level) {
    let ge = greater_than_equal(level, line);
    return ge;
  }
  let loud = levels.map(lambda3);
  let run = 4;
  function run_at(start) {
    if (less_than(start, 0) || greater_than(start + run, size)) {
      return false;
    }
    for (let i = start; less_than(i, start + run); i++) {
      if (not(loud[i])) {
        return false;
      }
    }
    return true;
  }
  let first = -1;
  for (let i = 0; less_than(i, size); i++) {
    if (run_at(i)) {
      first = i;
      break;
    }
  }
  if (equal(first, -1)) {
    first = loud.indexOf(true);
  }
  let last = -1;
  for (let i = subtract(size, 1); greater_than_equal(i, 0); i--) {
    if (run_at(subtract(i, run) + 1)) {
      last = i;
      break;
    }
  }
  if (equal(last, -1)) {
    last = loud.lastIndexOf(true);
  }
  let pad = 300;
  let total_ms = multiply(size, window_ms);
  let left = multiply(first, window_ms);
  let b3 = subtract(left, pad);
  let start_ms = math_max(0, b3);
  let end_ms = math_min(total_ms, multiply(last + 1, window_ms) + pad);
  let r = {
    start_ms,
    end_ms,
  };
  return r;
}
