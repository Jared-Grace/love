import { ebible_language_bengali } from "./ebible_language_bengali.mjs";
import { app_learn_eng_gloss_bengali_generate_download } from "./app_learn_eng_gloss_bengali_generate_download.mjs";
import { app_learn_eng_gloss_bengali_chapters_uploaded } from "./app_learn_eng_gloss_bengali_chapters_uploaded.mjs";
export function app_learn_eng_store_bengali() {
  "Everything this app knows about explaining English in Bengali, in one place - the language, its name and its question as Bengali readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_bengali(),
    name_own: "বাংলা",
    language_choose: "আপনি যে ভাষায় কথা বলেন সেটি বেছে নিন",
    title: "ইংরেজি শিখুন",
    download: app_learn_eng_gloss_bengali_generate_download,
    chapters_uploaded: app_learn_eng_gloss_bengali_chapters_uploaded,
    description:
      "প্রথমে বাইবেলের পদটি বাংলায় পড়ুন, তারপর ইংরেজিতে। প্রতিটি ইংরেজি শব্দ বাংলায় ব্যাখ্যা করা হয়েছে।",
  };
  return r;
}
