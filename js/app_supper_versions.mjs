import { ebible_choices } from "./ebible_choices.mjs";
import { app_supper_folders_get } from "./app_supper_folders_get.mjs";
import { app_supper_chosen_from_options } from "./app_supper_chosen_from_options.mjs";
import { app_supper_versions_hash_set } from "./app_supper_versions_hash_set.mjs";
import { app_shared_screen_set } from "./app_shared_screen_set.mjs";
import { app_supper_settings } from "./app_supper_settings.mjs";
import { app_shared_bible_subset_screen_generic } from "./app_shared_bible_subset_screen_generic.mjs";
import { bible_folder_key } from "./bible_folder_key.mjs";
export async function app_supper_versions(context) {
  let options = await ebible_choices();
  let folders = app_supper_folders_get(context);
  let chosen = app_supper_chosen_from_options(folders, options);
  function on_change() {
    app_supper_versions_hash_set(chosen);
  }
  async function back() {
    "back goes to settings, the screen the languages are chosen from";
    await app_shared_screen_set(context, app_supper_settings);
  }
  app_shared_bible_subset_screen_generic({
    context,
    options,
    chosen,
    name_property: "name",
    key_property: bible_folder_key(),
    on_change,
    choices_label: "Versions",
    back,
  });
}
