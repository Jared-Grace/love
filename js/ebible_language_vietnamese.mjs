import { ebible_folder_vietnamese } from "./ebible_folder_vietnamese.mjs";
export function ebible_language_vietnamese() {
  "Vietnamese, as one of the languages a reader can be handed - its name, the bible it is read from, and the code the address carries for it.";
  "The code is the one the list of every language already gives Vietnamese, so a link that chose Vietnamese in one app chooses the same Vietnamese in this one.";
  let r = {
    name: "Vietnamese",
    bible_folder: ebible_folder_vietnamese(),
    language_code: "vie",
  };
  return r;
}
