import { ebible_language_german } from "./ebible_language_german.mjs";
import { app_learn_eng_gloss_german_generate_download } from "./app_learn_eng_gloss_german_generate_download.mjs";
import { app_learn_eng_gloss_german_chapters_uploaded } from "./app_learn_eng_gloss_german_chapters_uploaded.mjs";
export function app_learn_eng_store_german() {
  "Everything this app knows about explaining English in German, in one place - the language, its name and its question as German readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_german(),
    name_own: "Deutsch",
    language_choose: "Wählen Sie die Sprache, die Sie sprechen",
    title: "Englisch lernen",
    download: app_learn_eng_gloss_german_generate_download,
    chapters_uploaded: app_learn_eng_gloss_german_chapters_uploaded,
    description:
      "Lesen Sie zuerst den Bibelvers auf Deutsch, dann auf Englisch. Jedes englische Wort wird auf Deutsch erklärt.",
  };
  return r;
}
