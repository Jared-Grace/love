import { app_learn_eng_gloss_authored_nepali } from "./app_learn_eng_gloss_authored_nepali.mjs";
import { app_learn_eng_gloss_authored_haitian } from "./app_learn_eng_gloss_authored_haitian.mjs";
import { app_learn_eng_gloss_authored_tamil } from "./app_learn_eng_gloss_authored_tamil.mjs";
import { app_learn_eng_gloss_authored_chinese } from "./app_learn_eng_gloss_authored_chinese.mjs";
import { app_learn_eng_gloss_authored_bengali } from "./app_learn_eng_gloss_authored_bengali.mjs";
import { app_learn_eng_gloss_authored_hindi } from "./app_learn_eng_gloss_authored_hindi.mjs";
import { app_learn_eng_gloss_authored_russian } from "./app_learn_eng_gloss_authored_russian.mjs";
import { app_learn_eng_gloss_authored_german } from "./app_learn_eng_gloss_authored_german.mjs";
import { ebible_language_tagalog } from "./ebible_language_tagalog.mjs";
import { app_learn_eng_gloss_tagalog_generate } from "./app_learn_eng_gloss_tagalog_generate.mjs";
import { app_learn_eng_gloss_tagalog_generate_upload_path } from "./app_learn_eng_gloss_tagalog_generate_upload_path.mjs";
import { app_learn_eng_gloss_tagalog_chapters_uploaded } from "./app_learn_eng_gloss_tagalog_chapters_uploaded.mjs";
import { ebible_language_spanish } from "./ebible_language_spanish.mjs";
import { app_learn_eng_gloss_spanish_generate } from "./app_learn_eng_gloss_spanish_generate.mjs";
import { app_learn_eng_gloss_spanish_generate_upload_path } from "./app_learn_eng_gloss_spanish_generate_upload_path.mjs";
import { app_learn_eng_gloss_spanish_chapters_uploaded } from "./app_learn_eng_gloss_spanish_chapters_uploaded.mjs";
import { app_learn_eng_gloss_authored_portuguese } from "./app_learn_eng_gloss_authored_portuguese.mjs";
import { app_learn_eng_gloss_authored_indonesian } from "./app_learn_eng_gloss_authored_indonesian.mjs";
import { app_learn_eng_gloss_authored_french } from "./app_learn_eng_gloss_authored_french.mjs";
import { app_learn_eng_gloss_authored_japanese } from "./app_learn_eng_gloss_authored_japanese.mjs";
import { app_learn_eng_gloss_authored_vietnamese } from "./app_learn_eng_gloss_authored_vietnamese.mjs";
import { app_learn_eng_gloss_authored_swahili } from "./app_learn_eng_gloss_authored_swahili.mjs";
import { app_learn_eng_gloss_authored_ukrainian } from "./app_learn_eng_gloss_authored_ukrainian.mjs";
import { app_learn_eng_gloss_authored_polish } from "./app_learn_eng_gloss_authored_polish.mjs";
import { app_learn_eng_gloss_authored_romanian } from "./app_learn_eng_gloss_authored_romanian.mjs";
export function app_learn_eng_gloss_authored() {
  "Every store of English words explained by hand in a reader's own language - the language, the name its store is kept under, where one of its chapters is published, and how to ask which chapters are.";
  "One list so that the commands an author runs are written once and handed a language code, instead of a copy of every command for every language. A new language is one more entry here plus the few names that must differ per language: the folder its chapters are kept in, its published address, and the two the reader's page asks by name.";
  "Urdu is not here: its explanations travel by a pipeline of their own.";
  let tagalog = {
    language: ebible_language_tagalog(),
    generate: app_learn_eng_gloss_tagalog_generate,
    upload_path: app_learn_eng_gloss_tagalog_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_tagalog_chapters_uploaded,
  };
  let spanish = {
    language: ebible_language_spanish(),
    generate: app_learn_eng_gloss_spanish_generate,
    upload_path: app_learn_eng_gloss_spanish_generate_upload_path,
    chapters_uploaded: app_learn_eng_gloss_spanish_chapters_uploaded,
  };
  let portuguese = app_learn_eng_gloss_authored_portuguese();
  let indonesian = app_learn_eng_gloss_authored_indonesian();
  let french = app_learn_eng_gloss_authored_french();
  let japanese = app_learn_eng_gloss_authored_japanese();
  let vietnamese = app_learn_eng_gloss_authored_vietnamese();
  let swahili = app_learn_eng_gloss_authored_swahili();
  let ukrainian = app_learn_eng_gloss_authored_ukrainian();
  let polish = app_learn_eng_gloss_authored_polish();
  let romanian = app_learn_eng_gloss_authored_romanian();
  let german = app_learn_eng_gloss_authored_german();
  let russian = app_learn_eng_gloss_authored_russian();
  let hindi = app_learn_eng_gloss_authored_hindi();
  let bengali = app_learn_eng_gloss_authored_bengali();
  let chinese = app_learn_eng_gloss_authored_chinese();
  let tamil = app_learn_eng_gloss_authored_tamil();
  let haitian = app_learn_eng_gloss_authored_haitian();
  let nepali = app_learn_eng_gloss_authored_nepali();
  let r = [
    tagalog,
    spanish,
    portuguese,
    indonesian,
    french,
    japanese,
    vietnamese,
    swahili,
    ukrainian,
    polish,
    romanian,
    german,
    russian,
    hindi,
    bengali,
    chinese,
    tamil,
    haitian,
    nepali,
  ];
  return r;
}
