import { arguments_assert } from "./arguments_assert.mjs";
import { picture_side_cut_write } from "./picture_side_cut_write.mjs";
export async function picture_border_cut_write(
  path_from,
  path_to,
  fraction_edge,
) {
  "$plain path_from";
  "$plain path_to";
  "$plain fraction_edge";
  "Cuts the same fraction off all four edges of a picture and writes what is left.";
  "★ IT EXISTS BECAUSE A MUSEUM PHOTOGRAPH OFTEN INCLUDES THE PICTURE FRAME. The painting is public domain and large enough, but the photograph was taken of the framed canvas, so a strip of carved gilt runs along every edge and lands inside the finished video. Choosing a different file usually means choosing a smaller one, and the frame is a fixed proportion of the edge, so cutting it away first and then shaping what is left keeps the big file and loses only the frame.";
  "The fraction is of each side separately, so it is taken off the width twice and off the height twice, and a tenth leaves four fifths of each dimension rather than nine tenths.";
  "It is the side cut with the one fraction on every edge, so the even trim and the overwrite are said there.";
  arguments_assert(arguments, 3);
  let r = await picture_side_cut_write(
    path_from,
    path_to,
    fraction_edge,
    fraction_edge,
    fraction_edge,
    fraction_edge,
  );
  return r;
}
