import {Mp4OutputFormat, VideoSampleSink, AudioSampleSink, VideoSampleSource, AudioSampleSource, canEncodeVideo, canEncodeAudio, QUALITY_HIGH} from "mediabunny";
import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { not } from "./not.mjs";
import { list_first } from "./list_first.mjs";
import { null_is } from "./null_is.mjs";
import { html_video_output_start } from "./html_video_output_start.mjs";
import { html_video_pieces_samples_add } from "./html_video_pieces_samples_add.mjs";
import { html_video_piece_video } from "./html_video_piece_video.mjs";
import { html_video_piece_audio } from "./html_video_piece_audio.mjs";
import { html_video_output_finish_blob } from "./html_video_output_finish_blob.mjs";
export async function html_video_pieces_join_encode_or_null(pieces) {
  "$plain pieces";
  ("The pieces (see ",
    fn_name("html_video_items_pieces_or_null"),
    ") joined into one video, each cut exactly at its seconds, by decoding the frames and encoding them again with the browser's own video tools - much faster than playing them, since nothing waits for the clock. null when this browser cannot decode the recordings or encode a video an MP4 can hold.");
  arguments_assert(arguments, 1);
  for (let piece of pieces) {
    let can =
      (await piece.video.canDecode()) && (await piece.audio.canDecode());
    if (not(can)) {
      return null;
    }
  }
  let first = list_first(pieces);
  let width = first.video.codedWidth;
  let height = first.video.codedHeight;
  let video_codec = null;
  for (let codec of ["avc", "vp9", "av1"]) {
    if (
      null_is(video_codec) &&
      (await canEncodeVideo(codec, {
        width,
        height,
        quality: QUALITY_HIGH,
      }))
    ) {
      video_codec = codec;
    }
  }
  let audio_codec = null;
  for (let codec of ["aac", "opus"]) {
    if (
      null_is(audio_codec) &&
      (await canEncodeAudio(codec, {
        quality: QUALITY_HIGH,
      }))
    ) {
      audio_codec = codec;
    }
  }
  if (null_is(video_codec) || null_is(audio_codec)) {
    return null;
  }
  let format = new Mp4OutputFormat({
    fastStart: "in-memory",
  });
  ("A recording a different size from the first is fitted inside it, whole, rather than stopping the download.");
  let video_source = new VideoSampleSource({
    codec: video_codec,
    quality: QUALITY_HIGH,
    sizeChangeBehavior: "contain",
  });
  let audio_source = new AudioSampleSource({
    codec: audio_codec,
    quality: QUALITY_HIGH,
  });
  let output = await html_video_output_start(
    format,
    video_source,
    audio_source,
    first.video.rotation,
  );
  function video_sink(track) {
    let r = new VideoSampleSink(track);
    return r;
  }
  function audio_sink(track) {
    let r4 = new AudioSampleSink(track);
    return r4;
  }
  ("Picture first, then sound: the file weaves the two together, so it holds all of the picture until the sound arrives. For one download that fits in memory, and was checked not to stall.");
  let v = await html_video_pieces_samples_add(
    pieces,
    html_video_piece_video,
    video_sink,
    video_source,
  );
  let v2 = await html_video_pieces_samples_add(
    pieces,
    html_video_piece_audio,
    audio_sink,
    audio_source,
  );
  await Promise.all([v, v2]);
  let joined = await html_video_output_finish_blob(output);
  return joined;
}
