import { arguments_assert } from "./arguments_assert.mjs";
import { app_learn_js_happy_lesson_minutes_max } from "./app_learn_js_happy_lesson_minutes_max.mjs";
import { app_learn_js_happy_url_pieces_walked_minutes } from "./app_learn_js_happy_url_pieces_walked_minutes.mjs";
export async function app_learn_js_happy_url_pieces_walked(
  url,
  page_prepare,
  pieces,
) {
  "$plain url";
  "click through the code course at a given address as somebody who gets every question right, in pieces walked side by side, each in a browser of its own, with the page handed to page_prepare first, before it is opened - each piece held to the minutes one lesson is allowed by the clock";
  arguments_assert(arguments, 3);
  let minutes_max = app_learn_js_happy_lesson_minutes_max();
  let walked = await app_learn_js_happy_url_pieces_walked_minutes(
    url,
    page_prepare,
    pieces,
    minutes_max,
  );
  return walked;
}
