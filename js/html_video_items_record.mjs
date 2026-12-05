import { arguments_assert } from "./arguments_assert.mjs";
import { html_video_url_muted_loaded } from "./html_video_url_muted_loaded.mjs";
import { list_first } from "./list_first.mjs";
import { html_media_recorder_start } from "./html_media_recorder_start.mjs";
import { less_than } from "./less_than.mjs";
import { html_video_span_play } from "./html_video_span_play.mjs";
import { list_get } from "./list_get.mjs";
export async function html_video_items_record(context, items) {
  "$plain context";
  "$plain items";
  "One new recording made by playing recordings one after another, each only over its span: items is a list of {blob, audio, span}, the video, its decoded sound (null for none), and the part to keep ({start_ms, end_ms}, or null for all of it). The pictures are drawn onto a canvas the size of the first video and its sound is routed through context, and the canvas and the sound are recorded together as they play - so it takes as long as the spans themselves.";
  "A BROWSER CANNOT CUT A VIDEO, but it can record one, and it already records this page's takes the same way, from a canvas (human 2026-12-05: can it not trim somehow? - the website needs downloading). REJECTED: re-encoding the frames with the browser's own video tools - faster, but much more code and not whole in every phone's browser; and loading ffmpeg into the page - tens of megabytes and slow on a phone.";
  arguments_assert(arguments, 2);
  let destination = context.createMediaStreamDestination();
  let videos = [];
  let addresses = [];
  for (let item of items) {
    let address = URL.createObjectURL(item.blob);
    addresses.push(address);
    let video = await html_video_url_muted_loaded(address);
    videos.push(video);
  }
  let first = list_first(videos);
  let canvas = document.createElement("canvas");
  let width = first.videoWidth;
  let height = first.videoHeight;
  canvas.width = width;
  canvas.height = height;
  let ctx = canvas.getContext("2d");
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, width, height);
  let pictures = canvas.captureStream(30);
  let tracks = [
    ...pictures.getVideoTracks(),
    ...destination.stream.getAudioTracks(),
  ];
  let stream = new MediaStream(tracks);
  let stop = html_media_recorder_start(stream);
  let recorded = null;
  try {
    for (let i = 0; less_than(i, items.length); i++) {
      await html_video_span_play({
        ctx,
        width,
        height,
        video: list_get(videos, i),
        context,
        destination,
        item: list_get(items, i),
      });
    }
  } finally {
    recorded = await stop();
    for (let track of tracks) {
      track.stop();
    }
    for (let address of addresses) {
      URL.revokeObjectURL(address);
    }
  }
  return recorded;
}
