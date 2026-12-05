import { floor } from "./floor.mjs";
import { divide } from "./divide.mjs";
import { multiply } from "./multiply.mjs";
import { less_than } from "./less_than.mjs";
import { equal } from "./equal.mjs";
import { less_than_equal } from "./less_than_equal.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function audio_buffer_window_levels(audio, window_ms) {
  "$plain audio";
  "$plain window_ms";
  "Decoded sound's loudness in windows of window_ms each, in order: the root mean square of every channel's samples in the window, 0 to 1. A last window too short to fill is left out, as the Android app leaves it.";
  arguments_assert(arguments, 2);
  let top = multiply(audio.sampleRate, window_ms);
  let p = divide(top, 1000);
  let frames = floor(p);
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
    let sum = 0;
    for (let samples of channels) {
      for (let i = start; less_than(i, start + frames); i++) {
        sum += multiply(samples[i], samples[i]);
      }
    }
    let bottom = multiply(frames, channels.length);
    let divided = divide(sum, bottom);
    let v2 = Math.sqrt(divided);
    levels.push(v2);
  }
  return levels;
}
