import { ebible_folder_nepali } from "./ebible_folder_nepali.mjs";
export function ebible_language_nepali() {
  let r = {
    name: "नेपाली (Nepali)",
    bible_folder: ebible_folder_nepali(),
    language_code: "npi",
  };
  return r;
}
