import { ebible_folder_romanian } from "./ebible_folder_romanian.mjs";
export function ebible_language_romanian() {
  "Romanian, as one of the languages a reader can be handed - its name, the bible it is read from, and the code the address carries for it.";
  "The code is the one the list of every language already gives Romanian, so a link that chose Romanian in one app chooses the same Romanian in this one.";
  let r = {
    name: "Română (Romanian)",
    bible_folder: ebible_folder_romanian(),
    language_code: "ron",
  };
  return r;
}
