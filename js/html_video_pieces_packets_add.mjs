import {EncodedPacketSink} from "mediabunny";
import { less_than } from "./less_than.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { list_get } from "./list_get.mjs";
import { null_is } from "./null_is.mjs";
import { greater_than_equal } from "./greater_than_equal.mjs";
import { math_max } from "./math_max.mjs";
import { add } from "./add.mjs";
import { subtract } from "./subtract.mjs";
export async function html_video_pieces_packets_add(
  pieces,
  track_get,
  begins,
  source,
  config,
) {
  "$plain pieces";
  "Copies one track of every piece into source as it was recorded, never decoded, in order, each from its moment in begins up to its end and laid straight after the one before, then closes source. track_get picks the track out of a piece; config is how to read the track, which the first packet must carry.";
  arguments_assert(arguments, 5);
  let offset = 0;
  let configured = false;
  for (let i = 0; less_than(i, pieces.length); i++) {
    let piece = list_get(pieces, i);
    let begin = list_get(begins, i);
    let v = track_get(piece);
    let sink = new EncodedPacketSink(v);
    let from = await sink.getPacket(begin);
    if (null_is(from)) {
      from = await sink.getFirstPacket();
    }
    for await (let packet of sink.packets(from)) {
      if (greater_than_equal(packet.timestamp, piece.end)) {
        break;
      }
      let at = math_max(packet.timestamp, begin);
      let left = subtract(at, begin);
      let moved = packet.clone({
        timestamp: add(left, offset),
      });
      if (configured) {
        await source.add(moved);
      } else {
        await source.add(moved, {
          decoderConfig: config,
        });
        configured = true;
      }
    }
    let right = subtract(piece.end, begin);
    offset = add(offset, right);
  }
  source.close();
}
