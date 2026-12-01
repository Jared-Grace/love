import { ebible_folder_polish } from "./ebible_folder_polish.mjs";
export function ebible_language_polish() {
  "Polish, as one of the languages a reader can be handed - its name, the bible it is read from, and the code the address carries for it.";
  "The code is the one the list of every language already gives Polish, so a link that chose Polish in one app chooses the same Polish in this one.";
  let r = {
    name: "Polski (Polish)",
    bible_folder: ebible_folder_polish(),
    language_code: "pol",
  };
  return r;
}
