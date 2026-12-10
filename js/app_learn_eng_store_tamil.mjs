import { ebible_language_tamil } from "./ebible_language_tamil.mjs";
import { app_learn_eng_gloss_tamil_generate_download } from "./app_learn_eng_gloss_tamil_generate_download.mjs";
import { app_learn_eng_gloss_tamil_chapters_uploaded } from "./app_learn_eng_gloss_tamil_chapters_uploaded.mjs";
export function app_learn_eng_store_tamil() {
  "Everything this app knows about explaining English in Tamil, in one place - the language, its name and its question as Tamil readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_tamil(),
    name_own: "தமிழ்",
    language_choose: "நீங்கள் பேசும் மொழியைத் தேர்ந்தெடுங்கள்",
    title: "ஆங்கிலம் கற்போம்",
    download: app_learn_eng_gloss_tamil_generate_download,
    chapters_uploaded: app_learn_eng_gloss_tamil_chapters_uploaded,
    description:
      "முதலில் வேதாகம வசனத்தைத் தமிழில் வாசியுங்கள், பிறகு ஆங்கிலத்தில். ஒவ்வொரு ஆங்கில வார்த்தையும் தமிழில் விளக்கப்பட்டுள்ளது.",
  };
  return r;
}
