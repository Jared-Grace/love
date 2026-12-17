import {Mp4OutputFormat, WebMOutputFormat, EncodedPacketSink, EncodedVideoPacketSource, EncodedAudioPacketSource} from "mediabunny";
import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_first } from "./list_first.mjs";
import { not_equal } from "./not_equal.mjs";
import { list_includes } from "./list_includes.mjs";
import { null_is } from "./null_is.mjs";
import { html_video_output_start } from "./html_video_output_start.mjs";
import { html_video_pieces_packets_add } from "./html_video_pieces_packets_add.mjs";
import { html_video_piece_video } from "./html_video_piece_video.mjs";
import { html_video_piece_audio } from "./html_video_piece_audio.mjs";
import { html_video_output_finish_blob } from "./html_video_output_finish_blob.mjs";
export async function html_video_pieces_join_copy_or_null(pieces) {
  "$plain pieces";
  ("The pieces (see ",
    fn_name("html_video_items_pieces_or_null"),
    ") joined into one video by copying what was recorded, never decoding it - for a browser without the tools to make video, and still fast. A recording can only be entered at a whole picture, which comes every second or two, so each piece starts at the last whole picture at or before its start: up to two seconds of quiet may stay at the front. null when the recordings were not all recorded the same way, or no file kind here can hold them.");
  arguments_assert(arguments, 1);
  let first = list_first(pieces);
  let video_codec = first.video.codec;
  let audio_codec = first.audio.codec;
  let video_string = await first.video.getCodecParameterString();
  let audio_string = await first.audio.getCodecParameterString();
  ("Copied pictures are read with the first recording's settings, so every recording must share them.");
  for (let piece of pieces) {
    if (
      not_equal(piece.video.codec, video_codec) ||
      not_equal(piece.audio.codec, audio_codec) ||
      not_equal(await piece.video.getCodecParameterString(), video_string) ||
      not_equal(await piece.audio.getCodecParameterString(), audio_string) ||
      not_equal(piece.video.codedWidth, first.video.codedWidth) ||
      not_equal(piece.video.codedHeight, first.video.codedHeight) ||
      not_equal(piece.audio.sampleRate, first.audio.sampleRate) ||
      not_equal(piece.audio.numberOfChannels, first.audio.numberOfChannels)
    ) {
      return null;
    }
  }
  let format = null;
  ("WEBM FIRST: what a browser records as WebM can also be put in an MP4, but not every browser plays it from there; what cannot go in a WebM goes in an MP4.");
  for (let candidate of [
    new WebMOutputFormat(),
    new Mp4OutputFormat({
      fastStart: "in-memory",
    }),
  ]) {
    let list = candidate.getSupportedVideoCodecs();
    let holds =
      list_includes(list, video_codec) &&
      list_includes(candidate.getSupportedAudioCodecs(), audio_codec);
    if (null_is(format) && holds) {
      format = candidate;
    }
  }
  if (null_is(format)) {
    return null;
  }
  let begins = [];
  for (let piece of pieces) {
    let key = await new EncodedPacketSink(piece.video).getKeyPacket(
      piece.start,
    );
    if (null_is(key)) {
      key = await new EncodedPacketSink(piece.video).getFirstPacket();
    }
    begins.push(key.timestamp);
  }
  let video_source = new EncodedVideoPacketSource(video_codec);
  let audio_source = new EncodedAudioPacketSource(audio_codec);
  let output = await html_video_output_start(
    format,
    video_source,
    audio_source,
    first.video.rotation,
  );
  let video_config = await first.video.getDecoderConfig();
  let audio_config = await first.audio.getDecoderConfig();
  ("Picture first, then sound, for the reason ",
    fn_name("html_video_pieces_join_encode_or_null"),
    " gives.");
  let v = await html_video_pieces_packets_add(
    pieces,
    html_video_piece_video,
    begins,
    video_source,
    video_config,
  );
  let v2 = await html_video_pieces_packets_add(
    pieces,
    html_video_piece_audio,
    begins,
    audio_source,
    audio_config,
  );
  await Promise.all([v, v2]);
  let joined = await html_video_output_finish_blob(output);
  return joined;
}
