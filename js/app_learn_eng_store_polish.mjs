import { ebible_language_polish } from "./ebible_language_polish.mjs";
import { app_learn_eng_gloss_polish_generate_download } from "./app_learn_eng_gloss_polish_generate_download.mjs";
import { app_learn_eng_gloss_polish_chapters_uploaded } from "./app_learn_eng_gloss_polish_chapters_uploaded.mjs";
export function app_learn_eng_store_polish() {
  "Everything this app knows about explaining English in Polish, in one place - the language, its name and its question as Polish readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_polish(),
    name_own: "Polski",
    language_choose: "Wybierz język, w którym mówisz",
    title: "Ucz się angielskiego",
    download: app_learn_eng_gloss_polish_generate_download,
    chapters_uploaded: app_learn_eng_gloss_polish_chapters_uploaded,
    description:
      "Najpierw przeczytaj werset Biblii po polsku, potem po angielsku. Każde angielskie słowo jest wyjaśnione po polsku.",
  };
  return r;
}
