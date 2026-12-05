import { arguments_assert } from "./arguments_assert.mjs";
export async function html_audio_buffer_or_null(context, blob) {
  "$plain context";
  "$plain blob";
  "A recording's sound, decoded by the browser through context into samples; null when the browser finds no sound in it it can read.";
  arguments_assert(arguments, 2);
  let bytes = await blob.arrayBuffer();
  try {
    let audio = await context.decodeAudioData(bytes);
    return audio;
  } catch (e) {
    return null;
  }
}
