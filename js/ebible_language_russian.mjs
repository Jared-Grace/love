import { ebible_folder_russian } from "./ebible_folder_russian.mjs";
export function ebible_language_russian() {
  let r = {
    name: "русский (Russian)",
    bible_folder: ebible_folder_russian(),
    language_code: "rus",
  };
  return r;
}
