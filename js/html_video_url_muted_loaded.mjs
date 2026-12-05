import { arguments_assert } from "./arguments_assert.mjs";
export async function html_video_url_muted_loaded(address) {
  "$plain address";
  "A video element, not on the page, playing nothing yet, holding the video at address with its first picture ready - muted, so it may start playing without a fresh tap. Throws when the browser cannot read the video.";
  arguments_assert(arguments, 1);
  let video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.src = address;
  await new Promise(function loaded(resolve, reject) {
    video.onloadeddata = resolve;
    video.onerror = function failed() {
      reject(new Error("A video could not be read"));
    };
  });
  return video;
}
