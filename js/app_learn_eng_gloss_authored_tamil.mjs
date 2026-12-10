import { ebible_language_tamil } from "./ebible_language_tamil.mjs";
import { app_learn_eng_gloss_tamil_generate } from "./app_learn_eng_gloss_tamil_generate.mjs";
import { app_learn_eng_gloss_tamil_generate_upload_path } from "./app_learn_eng_gloss_tamil_generate_upload_path.mjs";
import { app_learn_eng_gloss_tamil_chapters_uploaded } from "./app_learn_eng_gloss_tamil_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_tamil() {
  let r = {
    language: ebible_language_tamil(),
    generate: app_learn_eng_gloss_tamil_generate,
    upload_path: app_learn_eng_gloss_tamil_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_tamil_chapters_uploaded,
  };
  return r;
}
