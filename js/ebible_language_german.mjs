import { ebible_folder_german } from "./ebible_folder_german.mjs";
export function ebible_language_german() {
  "German, as one of the languages a reader can be handed - its name, the bible it is read from, and the code the address carries for it.";
  "The code is the one the list of every language already gives German, so a link that chose German in one app chooses the same German in this one.";
  let r = {
    name: "Deutsch (German)",
    bible_folder: ebible_folder_german(),
    language_code: "deu",
  };
  return r;
}
