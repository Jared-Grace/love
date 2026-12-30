import { app_shared_game_tile_coordinates_get } from "./app_shared_game_tile_coordinates_get.mjs";
import { app_shared_game_event_target_closest_tile } from "./app_shared_game_event_target_closest_tile.mjs";
import { null_is } from "./null_is.mjs";
export function app_g_event_target_closest_tile_coordinates(e) {
  "null when the tap was on no tile at all";
  let tile = app_shared_game_event_target_closest_tile(e);
  if (null_is(tile)) {
    return null;
  }
  let clicked_coordinates = app_shared_game_tile_coordinates_get(tile);
  return clicked_coordinates;
}
