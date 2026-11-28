import { ebible_language_japanese } from "./ebible_language_japanese.mjs";
import { app_learn_eng_gloss_japanese_generate_download } from "./app_learn_eng_gloss_japanese_generate_download.mjs";
import { app_learn_eng_gloss_japanese_chapters_uploaded } from "./app_learn_eng_gloss_japanese_chapters_uploaded.mjs";
export function app_learn_eng_store_japanese() {
  "Everything this app knows about explaining English in Japanese, in one place - the language, its name and its question as Japanese readers write them, and how to fetch its explanations.";
  "One function per language, so a new language is one more function shaped like this one, and every screen that offers languages reads it from here rather than each keeping its own list to forget.";
  let r = {
    language: ebible_language_japanese(),
    name_own: "日本語",
    language_choose: "あなたが話す言語を選んでください",
    title: "英語を学ぶ",
    download: app_learn_eng_gloss_japanese_generate_download,
    chapters_uploaded: app_learn_eng_gloss_japanese_chapters_uploaded,
    description:
      "聖書の一節をまず日本語で、次に英語で読みます。英語の単語はひとつずつ日本語で説明されています。",
  };
  return r;
}
