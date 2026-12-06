import { ebible_language_russian } from "./ebible_language_russian.mjs";
import { app_learn_eng_gloss_russian_generate_download } from "./app_learn_eng_gloss_russian_generate_download.mjs";
import { app_learn_eng_gloss_russian_chapters_uploaded } from "./app_learn_eng_gloss_russian_chapters_uploaded.mjs";
export function app_learn_eng_store_russian() {
  "Everything this app knows about explaining English in Russian, in one place - the language, its name and its question as Russian readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_russian(),
    name_own: "Русский",
    language_choose: "Выберите язык, на котором вы говорите",
    title: "Учим английский",
    download: app_learn_eng_gloss_russian_generate_download,
    chapters_uploaded: app_learn_eng_gloss_russian_chapters_uploaded,
    description:
      "Сначала прочитайте стих Библии на русском, потом на английском. Каждое английское слово объясняется на русском.",
  };
  return r;
}
