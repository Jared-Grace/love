import { ebible_folder_chinese } from "./ebible_folder_chinese.mjs";
export function ebible_language_chinese() {
  let r = {
    name: "简体中文 (Simplified Chinese)",
    bible_folder: ebible_folder_chinese(),
    language_code: "cmn",
  };
  return r;
}
