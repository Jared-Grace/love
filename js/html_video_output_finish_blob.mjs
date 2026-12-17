import { arguments_assert } from "./arguments_assert.mjs";
export async function html_video_output_finish_blob(output) {
  "$plain output";
  "Finishes a video file made in memory and answers it as one video blob of its own kind.";
  arguments_assert(arguments, 1);
  await output.finalize();
  let joined = new Blob([output.target.buffer], {
    type: output.format.mimeType,
  });
  return joined;
}
