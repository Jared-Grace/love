import { arguments_assert } from "./arguments_assert.mjs";
import { baseline_names_change } from "./baseline_names_change.mjs";
import { property_get } from "./property_get.mjs";
import { list_map } from "./list_map.mjs";
import { baseline_change_refuse } from "./baseline_change_refuse.mjs";
export async function baseline_names_gate_app_generic(
  offenders,
  path,
  hint,
  name_write,
  app,
) {
  arguments_assert(arguments, 5);
  ("Run a gate that measures a flat list of offending names against what the repo already carried, exactly as its sibling without the app does, and say which app every name that moved belongs to.");
  ("A deployment decides which red gates hold an app back by looking for something that app ships among the names a gate complained about. A gate whose names are data rather than functions - lesson ids, colours, words - names nothing any app ships, so it is sorted as being about somewhere else and holds no app back at all, however much it is about one app.");
  ("Written down as the app at fault, beside the name that moved, the reader that sorts gates takes the app as the whole of who is accused and the name as what it was found in. So only the app named is held back, and every other app goes on as before.");
  ("The app is spelled as its main function's name, because that is what the sorting finds in what an app ships.");
  ("2026-12-13, at the human's asking: a learn_js lesson id renamed or dropped would have gone out to learners unstopped, and every learner who had finished that lesson would have lost it.");
  let change = await baseline_names_change(offenders, path);
  let added = property_get(change, "added");
  let stale = property_get(change, "stale");
  function accused(name) {
    let entry = {
      app,
      name,
    };
    return entry;
  }
  let added_accused = list_map(added, accused);
  let stale_accused = list_map(stale, accused);
  function hint_get() {
    return hint;
  }
  let r = await baseline_change_refuse(
    added_accused,
    stale_accused,
    hint_get,
    name_write,
  );
  return r;
}
