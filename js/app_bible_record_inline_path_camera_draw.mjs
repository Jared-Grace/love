import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_frame_size } from "./app_bible_record_frame_size.mjs";
import { property_get } from "./property_get.mjs";
import { html_request_animation_frame } from "./html_request_animation_frame.mjs";
import { app_bible_record_frame_draw } from "./app_bible_record_frame_draw.mjs";
export async function app_bible_record_inline_path_camera_draw({
  held,
  camera_element,
  canvas_element,
  reference,
  text,
}) {
  "$plain held camera_element canvas_element reference text";
  "Draws the recorder's frame - the camera's picture with the passage's reference and text below it - onto canvas_element, every frame the screen shows, until the camera held in held is turned off.";
  arguments_assert(arguments, 1);
  let size = app_bible_record_frame_size();
  let width = property_get(size, "width");
  let height = property_get(size, "height");
  canvas_element.width = width;
  canvas_element.height = height;
  let ctx = canvas_element.getContext("2d");
  while (property_get(held, "camera_on")) {
    await html_request_animation_frame();
    app_bible_record_frame_draw(
      ctx,
      camera_element,
      width,
      height,
      reference,
      text,
    );
  }
}
