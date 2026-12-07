import { ebible_folder_hindi } from "./ebible_folder_hindi.mjs";
export function ebible_language_hindi() {
  let r = {
    name: "हिन्दी (Hindi)",
    bible_folder: ebible_folder_hindi(),
    language_code: "hin",
  };
  return r;
}
