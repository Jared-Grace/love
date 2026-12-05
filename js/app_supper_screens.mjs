import { app_supper_settings } from "./app_supper_settings.mjs";
import { app_supper_versions } from "./app_supper_versions.mjs";
export function app_supper_screens(home_fn) {
  let screens = [home_fn, app_supper_settings, app_supper_versions];
  return screens;
}
