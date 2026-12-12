import { ebible_language_nepali } from "./ebible_language_nepali.mjs";
import { app_learn_eng_gloss_nepali_generate } from "./app_learn_eng_gloss_nepali_generate.mjs";
import { app_learn_eng_gloss_nepali_generate_upload_path } from "./app_learn_eng_gloss_nepali_generate_upload_path.mjs";
import { app_learn_eng_gloss_nepali_chapters_uploaded } from "./app_learn_eng_gloss_nepali_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_nepali() {
  let r = {
    language: ebible_language_nepali(),
    generate: app_learn_eng_gloss_nepali_generate,
    upload_path: app_learn_eng_gloss_nepali_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_nepali_chapters_uploaded,
  };
  return r;
}
