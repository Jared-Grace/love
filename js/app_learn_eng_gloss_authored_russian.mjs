import { ebible_language_russian } from "./ebible_language_russian.mjs";
import { app_learn_eng_gloss_russian_generate } from "./app_learn_eng_gloss_russian_generate.mjs";
import { app_learn_eng_gloss_russian_generate_upload_path } from "./app_learn_eng_gloss_russian_generate_upload_path.mjs";
import { app_learn_eng_gloss_russian_chapters_uploaded } from "./app_learn_eng_gloss_russian_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_russian() {
  let r = {
    language: ebible_language_russian(),
    generate: app_learn_eng_gloss_russian_generate,
    upload_path: app_learn_eng_gloss_russian_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_russian_chapters_uploaded,
  };
  return r;
}
