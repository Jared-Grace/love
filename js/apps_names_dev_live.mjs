import { arguments_assert } from "./arguments_assert.mjs";
import { apps_names_dev } from "./apps_names_dev.mjs";
import { apps_names } from "./apps_names.mjs";
import { list_intersection } from "./list_intersection.mjs";
export async function apps_names_dev_live() {
  arguments_assert(arguments, 0);
  ("The apps that have a dev page and still exist.");
  ("A renamed or retired app leaves its old dev page behind, because that folder is never committed and nothing tidies it. Such a page cannot be built again: its name is looked up among the apps, and finds none or finds a different one. The search page is the second kind - its name is inside bible_search.");
  let dev = await apps_names_dev();
  let names = await apps_names();
  let live = list_intersection(dev, names);
  return live;
}
