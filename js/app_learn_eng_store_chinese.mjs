import { ebible_language_chinese } from "./ebible_language_chinese.mjs";
import { app_learn_eng_gloss_chinese_generate_download } from "./app_learn_eng_gloss_chinese_generate_download.mjs";
import { app_learn_eng_gloss_chinese_chapters_uploaded } from "./app_learn_eng_gloss_chinese_chapters_uploaded.mjs";
export function app_learn_eng_store_chinese() {
  "Everything this app knows about explaining English in Chinese, in one place - the language, its name and its question as Chinese readers write them, and how to fetch its explanations.";
  let r = {
    language: ebible_language_chinese(),
    name_own: "简体中文",
    language_choose: "请选择你说的语言",
    title: "学英语",
    download: app_learn_eng_gloss_chinese_generate_download,
    chapters_uploaded: app_learn_eng_gloss_chinese_chapters_uploaded,
    description: "先读中文的圣经经文，再读英文的。每个英文单词都用中文解释。",
  };
  return r;
}
