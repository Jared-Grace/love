import { ebible_language_chinese } from "./ebible_language_chinese.mjs";
import { app_learn_eng_gloss_chinese_generate } from "./app_learn_eng_gloss_chinese_generate.mjs";
import { app_learn_eng_gloss_chinese_generate_upload_path } from "./app_learn_eng_gloss_chinese_generate_upload_path.mjs";
import { app_learn_eng_gloss_chinese_chapters_uploaded } from "./app_learn_eng_gloss_chinese_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_chinese() {
  let r = {
    language: ebible_language_chinese(),
    generate: app_learn_eng_gloss_chinese_generate,
    upload_path: app_learn_eng_gloss_chinese_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_chinese_chapters_uploaded,
  };
  return r;
}
