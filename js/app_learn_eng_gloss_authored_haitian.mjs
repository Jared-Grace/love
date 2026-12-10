import { ebible_language_haitian } from "./ebible_language_haitian.mjs";
import { app_learn_eng_gloss_haitian_generate } from "./app_learn_eng_gloss_haitian_generate.mjs";
import { app_learn_eng_gloss_haitian_generate_upload_path } from "./app_learn_eng_gloss_haitian_generate_upload_path.mjs";
import { app_learn_eng_gloss_haitian_chapters_uploaded } from "./app_learn_eng_gloss_haitian_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_haitian() {
  let r = {
    language: ebible_language_haitian(),
    generate: app_learn_eng_gloss_haitian_generate,
    upload_path: app_learn_eng_gloss_haitian_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_haitian_chapters_uploaded,
  };
  return r;
}
