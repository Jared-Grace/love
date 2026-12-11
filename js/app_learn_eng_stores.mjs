import { app_learn_eng_store_haitian } from "./app_learn_eng_store_haitian.mjs";
import { app_learn_eng_store_tamil } from "./app_learn_eng_store_tamil.mjs";
import { app_learn_eng_store_chinese } from "./app_learn_eng_store_chinese.mjs";
import { app_learn_eng_store_bengali } from "./app_learn_eng_store_bengali.mjs";
import { app_learn_eng_store_hindi } from "./app_learn_eng_store_hindi.mjs";
import { app_learn_eng_store_russian } from "./app_learn_eng_store_russian.mjs";
import { app_learn_eng_store_german } from "./app_learn_eng_store_german.mjs";
import { app_learn_eng_store_urdu } from "./app_learn_eng_store_urdu.mjs";
import { app_learn_eng_store_tagalog } from "./app_learn_eng_store_tagalog.mjs";
import { app_learn_eng_store_spanish } from "./app_learn_eng_store_spanish.mjs";
import { app_learn_eng_store_portuguese } from "./app_learn_eng_store_portuguese.mjs";
import { app_learn_eng_store_indonesian } from "./app_learn_eng_store_indonesian.mjs";
import { app_learn_eng_store_french } from "./app_learn_eng_store_french.mjs";
import { app_learn_eng_store_japanese } from "./app_learn_eng_store_japanese.mjs";
import { app_learn_eng_store_vietnamese } from "./app_learn_eng_store_vietnamese.mjs";
import { app_learn_eng_store_swahili } from "./app_learn_eng_store_swahili.mjs";
import { app_learn_eng_store_ukrainian } from "./app_learn_eng_store_ukrainian.mjs";
import { app_learn_eng_store_polish } from "./app_learn_eng_store_polish.mjs";
import { app_learn_eng_store_romanian } from "./app_learn_eng_store_romanian.mjs";
export function app_learn_eng_stores() {
  "Every store of English words explained in a reader's own language, each beside the language it explains in - how to fetch one of its chapters, and how to ask which chapters it has published.";
  "The app offers exactly these languages and nothing else, because a language here is only readable once somebody has explained the English in it word by word. So a new language is one more entry here, and the offering, the fetching and the chapter list all follow from it rather than each having to be told.";
  "The first entry is the one the app opens in when the reader has chosen none of them.";
  let urdu = app_learn_eng_store_urdu();
  let tagalog = app_learn_eng_store_tagalog();
  let spanish = app_learn_eng_store_spanish();
  let portuguese = app_learn_eng_store_portuguese();
  let indonesian = app_learn_eng_store_indonesian();
  let french = app_learn_eng_store_french();
  let japanese = app_learn_eng_store_japanese();
  let vietnamese = app_learn_eng_store_vietnamese();
  let swahili = app_learn_eng_store_swahili();
  let ukrainian = app_learn_eng_store_ukrainian();
  let polish = app_learn_eng_store_polish();
  let romanian = app_learn_eng_store_romanian();
  let german = app_learn_eng_store_german();
  let russian = app_learn_eng_store_russian();
  let hindi = app_learn_eng_store_hindi();
  let bengali = app_learn_eng_store_bengali();
  let chinese = app_learn_eng_store_chinese();
  let tamil = app_learn_eng_store_tamil();
  let haitian = app_learn_eng_store_haitian();
  let r = [
    urdu,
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
  ];
  return r;
}
