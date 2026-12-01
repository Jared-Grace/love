import { ebible_language_polish } from "./ebible_language_polish.mjs";
import { app_learn_eng_gloss_polish_generate } from "./app_learn_eng_gloss_polish_generate.mjs";
import { app_learn_eng_gloss_polish_generate_upload_path } from "./app_learn_eng_gloss_polish_generate_upload_path.mjs";
import { app_learn_eng_gloss_polish_chapters_uploaded } from "./app_learn_eng_gloss_polish_chapters_uploaded.mjs";
export function app_learn_eng_gloss_authored_polish() {
  "The authored store of English words explained in Polish - the language, the name its chapters are kept under, where one of them is published, and how to ask which are.";
  "Its own function so that adding a language to the list of authored stores is one call added to that list.";
  let r = {
    language: ebible_language_polish(),
    generate: app_learn_eng_gloss_polish_generate,
    upload_path: app_learn_eng_gloss_polish_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_polish_chapters_uploaded,
  };
  return r;
}
