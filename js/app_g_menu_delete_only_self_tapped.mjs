import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
import { g_coordinates_key } from "./g_coordinates_key.mjs";
import { equal } from "./equal.mjs";
import { app_g_menu_delete_only } from "./app_g_menu_delete_only.mjs";
export function app_g_menu_delete_only_self_tapped(world, div_map, target) {
  arguments_assert(arguments, 3);
  ('a tap on the player themselves opens the menu, as it does in the main game, rather than walking nowhere; answers whether it did, so the game\'s own tap stops there. Shared by every street game that offers only the delete choice in that menu, so a tap on yourself means the same in each (human 2026-12-05: "tapping on player should open menu (DRY with g)", then "g_hero also should have a DRY overlay on tap self with delete data").');
  let me = property_get(world, "player");
  let target_key = g_coordinates_key(target);
  let me_key = g_coordinates_key(me);
  let self = equal(target_key, me_key);
  if (self) {
    app_g_menu_delete_only(div_map);
  }
  return self;
}
