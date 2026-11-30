import { ebible_folder_ukrainian } from "./ebible_folder_ukrainian.mjs";
export function ebible_language_ukrainian() {
  "Ukrainian, as one of the languages a reader can be handed - its name, the bible it is read from, and the code the address carries for it.";
  "The code is the one the list of every language already gives Ukrainian, so a link that chose Ukrainian in one app chooses the same Ukrainian in this one.";
  let r = {
    name: "Українська (Ukrainian)",
    bible_folder: ebible_folder_ukrainian(),
    language_code: "ukr",
  };
  return r;
}
