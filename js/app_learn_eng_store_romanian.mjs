import { ebible_language_romanian } from "./ebible_language_romanian.mjs";
import { app_learn_eng_gloss_romanian_generate_download } from "./app_learn_eng_gloss_romanian_generate_download.mjs";
import { app_learn_eng_gloss_romanian_chapters_uploaded } from "./app_learn_eng_gloss_romanian_chapters_uploaded.mjs";
export function app_learn_eng_store_romanian() {
  "Everything this app knows about explaining English in Romanian, in one place - the language, its name and its question as Romanian readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_romanian(),
    name_own: "Română",
    language_choose: "Alegeți limba pe care o vorbiți",
    title: "Învățați engleza",
    download: app_learn_eng_gloss_romanian_generate_download,
    chapters_uploaded: app_learn_eng_gloss_romanian_chapters_uploaded,
    description:
      "Mai întâi citiți versetul din Biblie în română, apoi în engleză. Fiecare cuvânt englezesc este explicat în română.",
  };
  return r;
}
