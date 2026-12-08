import { arguments_assert } from "./arguments_assert.mjs";
import { math_max } from "./math_max.mjs";
import { add } from "./add.mjs";
import { subtract } from "./subtract.mjs";
export async function html_video_pieces_samples_add(
  pieces,
  track_get,
  sink_make,
  source,
) {
  "$plain pieces";
  "Hands one track of every piece to source, decoded, in order, each cut to its seconds and laid straight after the one before, then closes source. track_get picks the track out of a piece; sink_make makes what reads that track's decoded samples. A sample that began a moment before its piece's start is moved up to the start, so nothing lands before the piece it belongs to.";
  arguments_assert(arguments, 4);
  let offset = 0;
  for (let piece of pieces) {
    let v = track_get(piece);
    let sink = sink_make(v);
    for await (let sample of sink.samples(piece.start, piece.end)) {
      let from = math_max(sample.timestamp, piece.start);
      let left = subtract(from, piece.start);
      let sum = add(left, offset);
      sample.setTimestamp(sum);
      await source.add(sample);
      sample.close();
    }
    let right = subtract(piece.end, piece.start);
    offset = add(offset, right);
  }
  source.close();
}
