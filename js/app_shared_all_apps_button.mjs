import { window_open } from "./window_open.mjs";
import { emoji_mobile } from "./emoji_mobile.mjs";
import { app_shared_all_apps_button_text } from "./app_shared_all_apps_button_text.mjs";
import { app_shared_button_wide_text_combine } from "./app_shared_button_wide_text_combine.mjs";
export function app_shared_all_apps_button(parent) {
  "every app can offer the way back out to the page listing all of them, without any of them writing that address down for itself: goes to the index page, which is where somebody who has finished with this app chooses the next one.";
  "The address is a relative one, so the app leads to whichever copy of the index it was itself opened from - the built site from the built site, the dev build from the dev build - and no app has to ask which copy it is standing in.";
  "It opens in a tab of its own, the same way the index leads out to an app: asked for by the human 2026-12-03, so the app being read stays open where it was. Not picked: going there in the tab already open, which is how it was before.";
  function on_click() {
    window_open("index.html");
  }
  let left = emoji_mobile();
  let right = app_shared_all_apps_button_text();
  let button = app_shared_button_wide_text_combine(
    parent,
    left,
    right,
    on_click,
  );
  return button;
}
