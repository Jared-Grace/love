import { object_property_names } from "./object_property_names.mjs";
import { not } from "./not.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function calendar_api_shapes_merge(before, after) {
  arguments_assert(arguments, 2);
  ("Every step, path and kind of value that either set of calendar answer shapes holds, so the record of what live pages may read only ever grows. A field that was once served stays owed to whoever still has that page open, even after a run that happened not to show it.");
  let merged = {};
  for (let shapes of [before, after]) {
    for (let step of object_property_names(shapes)) {
      merged[step] = merged[step] ?? {};
      for (let path of object_property_names(shapes[step])) {
        let kinds = merged[step][path] ?? [];
        for (let kind of shapes[step][path]) {
          let b = kinds.includes(kind);
          if (not(b)) {
            kinds.push(kind);
          }
        }
        kinds.sort();
        merged[step][path] = kinds;
      }
    }
  }
  return merged;
}
