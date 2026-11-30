import { arguments_assert } from "./arguments_assert.mjs";
import { app_bible_record_projects } from "./app_bible_record_projects.mjs";
import { list_empty_is } from "./list_empty_is.mjs";
import { html_div_text } from "./html_div_text.mjs";
import { app_shared_button_list_centered } from "./app_shared_button_list_centered.mjs";
import { identity } from "./identity.mjs";
import { app_shared_buttons_mark_current } from "./app_shared_buttons_mark_current.mjs";
export async function app_bible_record_projects_render(
  parent,
  current,
  on_pick,
) {
  "A button for every project already on this phone, the one in use marked the way the passage lists mark the one being read, so going back to an older project is a tap rather than its exact spelling typed again (human 2026-11-30). A typo used to start a new, empty project without saying so.";
  "Nothing is drawn on a phone with no projects yet, not even the heading.";
  arguments_assert(arguments, 3);
  let projects = await app_bible_record_projects();
  if (list_empty_is(projects)) {
    return;
  }
  html_div_text(parent, "Your projects:");
  let buttons = app_shared_button_list_centered(
    parent,
    projects,
    identity,
    on_pick,
  );
  app_shared_buttons_mark_current(buttons, projects, current);
  html_div_text(parent, "Or start a new one:");
}
