import { arguments_assert } from "./arguments_assert.mjs";
import { multiply } from "./multiply.mjs";
import { divide_floor } from "./divide_floor.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { float_arrays_span_rms } from "./float_arrays_span_rms.mjs";
export function audio_buffer_window_levels(audio, window_ms) {
  "$plain audio";
  "$plain window_ms";
  "Decoded sound's loudness in windows of window_ms each, in order: the root mean square of every channel's samples in the window, 0 to 1. A last window too short to fill is left out, as the Android app leaves it.";
  arguments_assert(arguments, 2);
  let top = multiply(audio.sampleRate, window_ms);
  let frames = divide_floor(top, 1000);
  let channels = [];
  for (let c = 0; less_than(c, audio.numberOfChannels); c++) {
    let v = audio.getChannelData(c);
    channels.push(v);
  }
  let levels = [];
  if (less_than(frames, 1) || equal(channels.length, 0)) {
    return levels;
  }
  for (
    let start = 0;
    less_than_equal(start + frames, audio.length);
    start += frames
  ) {
    let level = float_arrays_span_rms(channels, start, frames);
    levels.push(level);
  }
  return levels;
}
