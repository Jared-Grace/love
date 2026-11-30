import { ebible_language_vietnamese } from "./ebible_language_vietnamese.mjs";
import { app_learn_eng_gloss_vietnamese_generate_download } from "./app_learn_eng_gloss_vietnamese_generate_download.mjs";
import { app_learn_eng_gloss_vietnamese_chapters_uploaded } from "./app_learn_eng_gloss_vietnamese_chapters_uploaded.mjs";
export function app_learn_eng_store_vietnamese() {
  "Everything this app knows about explaining English in Vietnamese, in one place - the language, its name and its question as Vietnamese readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_vietnamese(),
    name_own: "Tiếng Việt",
    language_choose: "Hãy chọn ngôn ngữ bạn nói",
    title: "Học tiếng Anh",
    download: app_learn_eng_gloss_vietnamese_generate_download,
    chapters_uploaded: app_learn_eng_gloss_vietnamese_chapters_uploaded,
    description:
      "Đọc một câu Kinh Thánh bằng tiếng Việt trước, rồi bằng tiếng Anh. Mỗi từ tiếng Anh được giải thích bằng tiếng Việt.",
  };
  return r;
}
