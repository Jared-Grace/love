import {Input, BlobSource, Mp4InputFormat, QuickTimeInputFormat, WebMInputFormat} from "mediabunny";
import { arguments_assert } from "./arguments_assert.mjs";
import { null_is } from "./null_is.mjs";
import { null_not_is } from "./null_not_is.mjs";
import { divide } from "./divide.mjs";
import { math_min } from "./math_min.mjs";
export async function html_video_items_pieces_or_null(items) {
  "$plain items";
  "The recordings in items ({blob, span}, span being {start_ms, end_ms} or null for all of it) opened for cutting without playing them: a list of {video, audio, start, end}, the picture and sound tracks and the seconds to keep. null when any recording has no picture or no sound, since joining one of those is not something the fast ways do.";
  arguments_assert(arguments, 1);
  let pieces = [];
  for (let item of items) {
    ("Only the kinds a browser records in - every other kind's reader would more than double the page's size.");
    let input = new Input({
      source: new BlobSource(item.blob),
      formats: [
        new Mp4InputFormat(),
        new QuickTimeInputFormat(),
        new WebMInputFormat(),
      ],
    });
    let video = await input.getPrimaryVideoTrack();
    let audio = await input.getPrimaryAudioTrack();
    if (null_is(video) || null_is(audio)) {
      return null;
    }
    let start = 0;
    let end = await input.computeDuration();
    let span = item.span;
    if (null_not_is(span)) {
      start = divide(span.start_ms, 1000);
      let b = divide(span.end_ms, 1000);
      end = math_min(end, b);
    }
    pieces.push({
      video,
      audio,
      start,
      end,
    });
  }
  return pieces;
}
