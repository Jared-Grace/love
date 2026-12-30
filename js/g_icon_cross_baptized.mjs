import { g_icon_cross_baptized_unpositioned } from "./g_icon_cross_baptized_unpositioned.mjs";
import { g_img_square_style_position } from "./g_img_square_style_position.mjs";
export function g_icon_cross_baptized(div_map, coordinates) {
  "place the BLUE baptized cross (believes + baptized) on a tile, and hand it back so whoever moves the person can move their cross with them - the twin of the green one";
  let i = g_icon_cross_baptized_unpositioned(div_map);
  g_img_square_style_position(i, coordinates, "icon");
  return i;
}
