import { ebible_language_bengali } from "./ebible_language_bengali.mjs";
import { app_learn_eng_gloss_bengali_generate } from "./app_learn_eng_gloss_bengali_generate.mjs";
import { app_learn_eng_gloss_bengali_generate_upload_path } from "./app_learn_eng_gloss_bengali_generate_upload_path.mjs";
import { app_learn_eng_gloss_bengali_chapters_uploaded } from "./app_learn_eng_gloss_bengali_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_bengali() {
  let r = {
    language: ebible_language_bengali(),
    generate: app_learn_eng_gloss_bengali_generate,
    upload_path: app_learn_eng_gloss_bengali_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_bengali_chapters_uploaded,
  };
  return r;
}
