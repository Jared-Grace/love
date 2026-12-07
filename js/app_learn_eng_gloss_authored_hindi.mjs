import { ebible_language_hindi } from "./ebible_language_hindi.mjs";
import { app_learn_eng_gloss_hindi_generate } from "./app_learn_eng_gloss_hindi_generate.mjs";
import { app_learn_eng_gloss_hindi_generate_upload_path } from "./app_learn_eng_gloss_hindi_generate_upload_path.mjs";
import { app_learn_eng_gloss_hindi_chapters_uploaded } from "./app_learn_eng_gloss_hindi_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_hindi() {
  let r = {
    language: ebible_language_hindi(),
    generate: app_learn_eng_gloss_hindi_generate,
    upload_path: app_learn_eng_gloss_hindi_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_hindi_chapters_uploaded,
  };
  return r;
}
