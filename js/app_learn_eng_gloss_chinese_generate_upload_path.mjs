import { gloss_upload_namespace_en_learn_bible_chinese } from "./gloss_upload_namespace_en_learn_bible_chinese.mjs";
import { firebase_chapter_upload_path } from "./firebase_chapter_upload_path.mjs";
export function app_learn_eng_gloss_chinese_generate_upload_path(chapter_code) {
  let f_name = gloss_upload_namespace_en_learn_bible_chinese();
  let destination = firebase_chapter_upload_path(f_name, chapter_code);
  return destination;
}
