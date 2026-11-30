import { object_property_names } from "./object_property_names.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
import { calendar_e2e_life_walk } from "./calendar_e2e_life_walk.mjs";
import { true_is_assert_json } from "./true_is_assert_json.mjs";
import { calendar_api_shapes_remember } from "./calendar_api_shapes_remember.mjs";
export async function calendar_api_shapes_seed() {
  arguments_assert(arguments, 0);
  ("Walks the test server once and adds what it answered to the record of what live pages may read. Only true while the test server runs the same code as the live one - right after a live deploy, which sends the same code to both - so it is for starting the record, and for filling it in after a step is added to the walk.");
  let life = await calendar_e2e_life_walk();
  true_is_assert_json(life.ok, life);
  let merged = await calendar_api_shapes_remember(life.shapes);
  let r = {
    steps: object_property_names(merged).length,
  };
  return r;
}
