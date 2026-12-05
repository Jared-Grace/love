import { arguments_assert } from "./arguments_assert.mjs";
export async function html_camera_microphone_stream_upright(devices) {
  "$plain devices";
  "The front camera demanded upright - taller than wide - from the devices the caller has already made sure the browser gave, and throws when the camera has no upright picture of its own.";
  "DEMANDED RATHER THAN WISHED FOR (human 2026-12-05: on a phone's browser the camera is wide instead of tall): a wish was ignored, so the browser is held to it, and a camera that cannot meet it refuses instead of quietly sending a wide picture.";
  "Only a picture the camera itself gives counts: resizeMode none stops the browser meeting the demand by cutting a tall strip out of a wide picture, which is the zoom on the face refused twice (human 2026-11-23).";
  arguments_assert(arguments, 1);
  let stream = await devices.getUserMedia({
    video: {
      facingMode: "user",
      aspectRatio: {
        max: 1,
      },
      resizeMode: "none",
      height: {
        ideal: 1280,
      },
    },
    audio: true,
  });
  return stream;
}
