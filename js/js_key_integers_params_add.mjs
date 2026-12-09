import { not } from "./not.mjs";
export function js_key_integers_params_add(integers, params) {
  "the names checked to be whole numbers, with each parameter that can only ever be handed a written number added as known from the start, at -1, before any key in the code; a name already in the map keeps its place. Such a parameter may be handed 2.5, not a whole number; that is fine, because the map is read only to learn that a key is a number, and any number is a safe key. A new map, so the one handed in is not changed.";
  let all = new Map(integers);
  for (let name of params) {
    let b = all.has(name);
    if (not(b)) {
      all.set(name, -1);
    }
  }
  return all;
}
