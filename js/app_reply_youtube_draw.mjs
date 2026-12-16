import { arguments_assert } from "./arguments_assert.mjs";
import { app_shared_container_blue } from "./app_shared_container_blue.mjs";
import { html_insert } from "./html_insert.mjs";
import { app_reply_youtube_button_draw } from "./app_reply_youtube_button_draw.mjs";
export function app_reply_youtube_draw(
  root,
  testament_held,
  languages_show_held,
  update,
) {
  "Buttons at the very top of the page for replying to a commenter on YouTube, one for a Jewish commenter and one for a Christian.";
  "The choices they make are the same ones the rows further down make, so each row's buttons are marked again to show what is now chosen.";
  arguments_assert(arguments, 4);
  let top = app_shared_container_blue(root);
  html_insert(root, top, 0);
  app_reply_youtube_button_draw(
    top,
    testament_held,
    languages_show_held,
    update,
    true,
    "Jewish YouTube reply",
  );
  app_reply_youtube_button_draw(
    top,
    testament_held,
    languages_show_held,
    update,
    false,
    "Christian YouTube reply",
  );
}
