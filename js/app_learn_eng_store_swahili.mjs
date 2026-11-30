import { ebible_language_kenya } from "./ebible_language_kenya.mjs";
import { app_learn_eng_gloss_swahili_generate_download } from "./app_learn_eng_gloss_swahili_generate_download.mjs";
import { app_learn_eng_gloss_swahili_chapters_uploaded } from "./app_learn_eng_gloss_swahili_chapters_uploaded.mjs";
export function app_learn_eng_store_swahili() {
  "Everything this app knows about explaining English in Swahili, in one place - the language, its name and its question as Swahili readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_kenya(),
    name_own: "Kiswahili",
    language_choose: "Chagua lugha unayozungumza",
    title: "Jifunze Kiingereza",
    download: app_learn_eng_gloss_swahili_generate_download,
    chapters_uploaded: app_learn_eng_gloss_swahili_chapters_uploaded,
    description:
      "Soma mstari wa Biblia kwanza kwa Kiswahili, kisha kwa Kiingereza. Kila neno la Kiingereza limeelezwa kwa Kiswahili.",
  };
  return r;
}
