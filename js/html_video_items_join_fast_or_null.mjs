import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { html_video_items_pieces_or_null } from "./html_video_items_pieces_or_null.mjs";
import { null_is } from "./null_is.mjs";
import { catch_null_async } from "./catch_null_async.mjs";
import { html_video_pieces_join_encode_or_null } from "./html_video_pieces_join_encode_or_null.mjs";
import { html_video_pieces_join_copy_or_null } from "./html_video_pieces_join_copy_or_null.mjs";
export async function html_video_items_join_fast_or_null(items) {
  "$plain items";
  "The recordings in items ({blob, span}) joined into one video, each cut to its span, without playing them: cut exactly where the browser can make video, else copied from the whole picture just before each cut. null when neither way can read or hold these recordings - the caller then plays them instead, which is slow but works everywhere.";
  arguments_assert(arguments, 1);
  async function join() {
    let pieces = await html_video_items_pieces_or_null(items);
    if (null_is(pieces)) {
      return null;
    }
    async function encode() {
      let r = await html_video_pieces_join_encode_or_null(pieces);
      return r;
    }
    let encoded = await catch_null_async(encode);
    let b = null_is(encoded);
    if (not(b)) {
      return encoded;
    }
    let r2 = await html_video_pieces_join_copy_or_null(pieces);
    return r2;
  }
  let r3 = await catch_null_async(join);
  return r3;
}
