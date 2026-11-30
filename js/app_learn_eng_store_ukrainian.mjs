import { ebible_language_ukrainian } from "./ebible_language_ukrainian.mjs";
import { app_learn_eng_gloss_ukrainian_generate_download } from "./app_learn_eng_gloss_ukrainian_generate_download.mjs";
import { app_learn_eng_gloss_ukrainian_chapters_uploaded } from "./app_learn_eng_gloss_ukrainian_chapters_uploaded.mjs";
export function app_learn_eng_store_ukrainian() {
  "Everything this app knows about explaining English in Ukrainian, in one place - the language, its name and its question as Ukrainian readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_ukrainian(),
    name_own: "Українська",
    language_choose: "Виберіть мову, якою ви розмовляєте",
    title: "Вивчайте англійську",
    download: app_learn_eng_gloss_ukrainian_generate_download,
    chapters_uploaded: app_learn_eng_gloss_ukrainian_chapters_uploaded,
    description:
      "Спершу прочитайте біблійний вірш українською, потім англійською. Кожне англійське слово пояснено українською.",
  };
  return r;
}
