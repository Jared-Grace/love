import { fn_name } from "./fn_name.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function html_video_piece_video(piece) {
  "$plain piece";
  ("The picture track of a piece (see ",
    fn_name("html_video_items_pieces_or_null"),
    ").");
  arguments_assert(arguments, 1);
  let r = piece.video;
  return r;
}
