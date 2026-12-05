import { math_min } from "./math_min.mjs";
import { math_max } from "./math_max.mjs";
import { equal } from "./equal.mjs";
import { divide } from "./divide.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { not_equal } from "./not_equal.mjs";
import { subtract } from "./subtract.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_canvas_draw_contain_top } from "./html_canvas_draw_contain_top.mjs";
export async function html_video_span_play({
  ctx,
  width,
  height,
  video,
  context,
  destination,
  item,
}) {
  "$plain ctx width height video context destination item";
  "Plays one recording's span into what is being recorded: its pictures drawn onto the canvas ctx paints, width by height, as they play, and its decoded sound sent to destination from the same moment. item holds the sound (audio, or null for none) and the span ({start_ms, end_ms}, or null for the whole). Answers once the span has played.";
  "THE PICTURE PLAYS MUTED and the sound comes from the decoded copy instead: a browser lets a muted video start without a fresh tap, and a muted video gives no sound to take, so the two travel side by side from one start.";
  arguments_assert(arguments, 1);
  let audio = item.audio;
  let span = item.span;
  let start_s = equal(span, null) ? 0 : divide(span.start_ms, 1000);
  let end_s = equal(span, null) ? Infinity : divide(span.end_ms, 1000);
  video.currentTime = start_s;
  await new Promise(function seeked(resolve) {
    video.onseeked = resolve;
    if (greater_than_equal(video.readyState, 2) && equal(start_s, 0)) {
      resolve();
    }
  });
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, width, height);
  html_canvas_draw_contain_top(
    ctx,
    video,
    video.videoWidth,
    video.videoHeight,
    width,
    height,
  );
  let sound = null;
  if (not_equal(audio, null)) {
    sound = context.createBufferSource();
    sound.buffer = audio;
    sound.connect(destination);
    let left = math_min(end_s, audio.duration);
    let length_s = subtract(left, start_s);
    let m = math_max(0, length_s);
    sound.start(0, start_s, m);
  }
  await video.play();
  await new Promise(function played(resolve) {
    function frame() {
      if (video.ended || greater_than_equal(video.currentTime, end_s)) {
        resolve();
        return;
      }
      html_canvas_draw_contain_top(
        ctx,
        video,
        video.videoWidth,
        video.videoHeight,
        width,
        height,
      );
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  video.pause();
  if (not_equal(sound, null)) {
    try {
      sound.stop();
    } catch (e) {}
  }
}
