import { arguments_assert } from "./arguments_assert.mjs";
import { property_get } from "./property_get.mjs";
export function app_g_dev_routes_collect(r, day_conversation, hru) {
  arguments_assert(arguments, 3);
  let believe = property_get(r, "believe");
  let gospel_share = property_get(r, "gospel_share");
  let quick = property_get(r, "quick");
  let unbeliever = property_get(r, "unbeliever");
  let day_unbelievers = property_get(r, "day_unbelievers");
  let study = property_get(r, "study");
  let pray = property_get(r, "pray");
  let day_parts = property_get(r, "day_parts");
  let day_hours = property_get(r, "day_hours");
  let day_baptisms_collect = property_get(r, "day_baptisms_collect");
  let discern = property_get(r, "discern");
  let dove = property_get(r, "dove");
  let gratitude = property_get(r, "gratitude");
  let disciple = property_get(r, "disciple");
  let characters = property_get(r, "characters");
  ("THE KEY IS THE WORD AFTER THE # AND ALSO THE FOLDER THE SCREEN IS FILED IN, because the directory reads its folders off these names. The screens of a talk with an unbeliever say so in their own names for that reason, rather than being put in a folder by a list kept somewhere else.");
  let routes = {
    study,
    conversation_unbeliever: unbeliever,
    conversation_unbeliever_quick: quick,
    conversation_unbeliever_gospel_share: gospel_share,
    conversation_unbeliever_hru: hru,
    conversation_unbeliever_believe: believe,
    conversation_unbeliever_pray: pray,
    day_unbelievers,
    day_baptisms_collect,
    day_conversation,
    day_parts,
    day_hours,
    disciple,
    discern,
    dove,
    gratitude,
    characters,
  };
  return routes;
}
