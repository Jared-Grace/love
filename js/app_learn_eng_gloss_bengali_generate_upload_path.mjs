import { gloss_upload_namespace_en_learn_bible_bengali } from "./gloss_upload_namespace_en_learn_bible_bengali.mjs";
import { firebase_chapter_upload_path } from "./firebase_chapter_upload_path.mjs";
export function app_learn_eng_gloss_bengali_generate_upload_path(chapter_code) {
  let f_name = gloss_upload_namespace_en_learn_bible_bengali();
  let destination = firebase_chapter_upload_path(f_name, chapter_code);
  return destination;
}
