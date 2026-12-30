import { html_event_target_closest_class } from "./html_event_target_closest_class.mjs";
import { app_shared_game_class_tile } from "./app_shared_game_class_tile.mjs";
import { html_component_element_get } from "./html_component_element_get.mjs";
import { html_event_point_class_or_null } from "./html_event_point_class_or_null.mjs";
import { null_is } from "./null_is.mjs";
export function app_shared_game_event_target_closest_tile(e) {
  "The tile a tap was on, or null when it was on none.";
  "During a walk the map slides under the finger, so a tap can be pressed on one tile and let go on the next. The browser then hands the click to the whole map, and the tile meant is the one under the finger as it lifts.";
  let tile_class = app_shared_game_class_tile();
  let tile = html_event_target_closest_class(tile_class, e);
  let element = html_component_element_get(tile);
  if (null_is(element)) {
    let under = html_event_point_class_or_null(e, tile_class);
    return under;
  }
  return tile;
}
