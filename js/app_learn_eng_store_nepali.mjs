import { ebible_language_nepali } from "./ebible_language_nepali.mjs";
import { app_learn_eng_gloss_nepali_generate_download } from "./app_learn_eng_gloss_nepali_generate_download.mjs";
import { app_learn_eng_gloss_nepali_chapters_uploaded } from "./app_learn_eng_gloss_nepali_chapters_uploaded.mjs";
export function app_learn_eng_store_nepali() {
  "Everything this app knows about explaining English in Nepali, in one place - the language, its name and its question as Nepali readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_nepali(),
    name_own: "नेपाली",
    language_choose: "तपाईंले बोल्ने भाषा छान्नुहोस्",
    title: "अङ्ग्रेजी सिकौँ",
    download: app_learn_eng_gloss_nepali_generate_download,
    chapters_uploaded: app_learn_eng_gloss_nepali_chapters_uploaded,
    description:
      "पहिले बाइबलको पद नेपालीमा पढ्नुहोस्, त्यसपछि अङ्ग्रेजीमा। हरेक अङ्ग्रेजी शब्द नेपालीमा बुझाइएको छ।",
  };
  return r;
}
