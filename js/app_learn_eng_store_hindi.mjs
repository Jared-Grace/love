import { ebible_language_hindi } from "./ebible_language_hindi.mjs";
import { app_learn_eng_gloss_hindi_generate_download } from "./app_learn_eng_gloss_hindi_generate_download.mjs";
import { app_learn_eng_gloss_hindi_chapters_uploaded } from "./app_learn_eng_gloss_hindi_chapters_uploaded.mjs";
export function app_learn_eng_store_hindi() {
  "Everything this app knows about explaining English in Hindi, in one place - the language, its name and its question as Hindi readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_hindi(),
    name_own: "हिन्दी",
    language_choose: "वह भाषा चुनें जो आप बोलते हैं",
    title: "अंग्रेज़ी सीखें",
    download: app_learn_eng_gloss_hindi_generate_download,
    chapters_uploaded: app_learn_eng_gloss_hindi_chapters_uploaded,
    description:
      "पहले बाइबल का पद हिन्दी में पढ़ें, फिर अंग्रेज़ी में। हर अंग्रेज़ी शब्द हिन्दी में समझाया गया है।",
  };
  return r;
}
