import {Output, BufferTarget} from "mediabunny";
import { arguments_assert } from "./arguments_assert.mjs";
export async function html_video_output_start(
  format,
  video_source,
  audio_source,
  rotation,
) {
  "$plain format, video_source, audio_source, rotation";
  "A video file of this kind being made in memory, with one picture track turned by rotation and one sound track, started and ready for its pictures and sound.";
  arguments_assert(arguments, 4);
  let output = new Output({
    format,
    target: new BufferTarget(),
  });
  output.addVideoTrack(video_source, {
    rotation,
  });
  output.addAudioTrack(audio_source);
  await output.start();
  return output;
}
