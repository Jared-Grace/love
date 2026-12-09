import { ebible_folder_chinese } from "./ebible_folder_chinese.mjs";
import { ebible_folder_hindi } from "./ebible_folder_hindi.mjs";
import { text_combine } from "./text_combine.mjs";
import { fn_name } from "./fn_name.mjs";
import { ebible_language_english } from "./ebible_language_english.mjs";
import { ebible_language_original } from "./ebible_language_original.mjs";
import { ebible_language_urdu } from "./ebible_language_urdu.mjs";
import { ebible_language_punjabi } from "./ebible_language_punjabi.mjs";
import { ebible_language_luganda } from "./ebible_language_luganda.mjs";
import { ebible_language_kenya } from "./ebible_language_kenya.mjs";
import { ebible_language_telugu } from "./ebible_language_telugu.mjs";
import { ebible_language_bengali } from "./ebible_language_bengali.mjs";
import { ebible_language_arabic } from "./ebible_language_arabic.mjs";
import { ebible_folder_cebuano } from "./ebible_folder_cebuano.mjs";
import { ebible_folder_tagalog } from "./ebible_folder_tagalog.mjs";
export function ebible_languages_curated() {
  "The languages chosen for this repo one at a time by hand, each carrying the one translation chosen with it - the list this app shipped before every language eBible gives away freely was added beside it.";
  "Kept apart from the generated list next door for one reason: the code each of these is stored under lives in readers' browsers already, so it may be corrected by nobody. A curated entry wins over a generated one naming the same language, which is what keeps a reader's chosen language where they left it.";
  "It is not sorted here. Both lists are sorted together once they are joined, because sorting a part of a list says nothing about where its entries land in the whole.";
  text_combine("to add an entry, run: ", fn_name("ebible_languages_add"));
  ("EACH NAME IS WHAT ITS SPEAKERS CALL IT, THEN WHAT ENGLISH CALLS IT IN BRACKETS, the same shape every generated name already has: a reader looking for their own language finds it written the way they write it, and a reader who knows it only in English still finds it. A name with nothing to add - English, Luganda, Tagalog - stays one word rather than repeating itself in brackets. eBible's own spelling was the starting point and was corrected where it was off: Polskie is an adjective, Polski the language; the Hindi name carried an invisible mark.");
  let en = ebible_language_english();
  let o = ebible_language_original();
  let ur = ebible_language_urdu();
  let pa = ebible_language_punjabi();
  let lug = ebible_language_luganda();
  let ke = ebible_language_kenya();
  let te = ebible_language_telugu();
  let bn = ebible_language_bengali();
  let ar = ebible_language_arabic();
  let languages = [
    o,
    en,
    ur,
    ke,
    lug,
    bn,
    te,
    {
      name: "हिन्दी (Hindi)",
      bible_folder: ebible_folder_hindi(),
      language_code: "hin",
    },
    ar,
    {
      name: "Cebuano",
      bible_folder: ebible_folder_cebuano(),
      language_code: "ceb",
    },
    {
      name: "Tagalog",
      bible_folder: ebible_folder_tagalog(),
      language_code: "tgl",
    },
    {
      name: "Español (Spanish)",
      bible_folder: "spablm",
      language_code: "spa",
    },
    {
      name: "Français (French)",
      bible_folder: "frasbl",
      language_code: "fra",
    },
    {
      name: "አማርኛ (Amharic)",
      bible_folder: "am_ulb",
      language_code: "amh",
    },
    {
      name: "简体中文 (Simplified Chinese)",
      bible_folder: ebible_folder_chinese(),
      language_code: "cmn",
    },
    {
      name: "Nederlands (Dutch)",
      bible_folder: "nldnbg",
      language_code: "nld",
    },
    {
      name: "Igbo",
      bible_folder: "ibo",
      language_code: "ibo",
    },
    {
      name: "Hausa",
      bible_folder: "hausa",
      language_code: "hau",
    },
    {
      name: "Yorùbá (Yoruba)",
      bible_folder: "yor",
      language_code: "yor",
    },
    pa,
    {
      name: "Chichewa",
      bible_folder: "nya",
      language_code: "nya",
    },
    {
      name: "Português (Portuguese)",
      bible_folder: "porbrbsl",
      language_code: "por",
    },
    {
      name: "ગુજરાતી (Gujarati)",
      bible_folder: "guj2017",
      language_code: "guj",
    },
    {
      name: "Afaan Oromoo (Oromo)",
      bible_folder: "gaz",
      language_code: "gaz",
    },
    {
      name: "فارسی (Persian)",
      bible_folder: "pesopcb",
      language_code: "pes",
    },
    {
      name: "Türkçe (Turkish)",
      bible_folder: "turytc",
      language_code: "tur",
    },
    {
      name: "ଓଡ଼ିଆ (Oriya)",
      bible_folder: "ory",
      language_code: "ory",
    },
    {
      name: "मराठी (Marathi)",
      bible_folder: "mar",
      language_code: "mar",
    },
    {
      name: "ಕನ್ನಡ (Kannada)",
      bible_folder: "kanirv",
      language_code: "kan",
    },
    {
      name: "Twi",
      bible_folder: "twiasante",
      language_code: "twi",
    },
    {
      name: "Eʋegbe (Ewe)",
      bible_folder: "ewe",
      language_code: "ewe",
    },
    {
      name: "தமிழ் (Tamil)",
      bible_folder: "tamtcv",
      language_code: "tam",
    },
    {
      name: "মৈতৈলোন্ (Meitei)",
      bible_folder: "mni",
      language_code: "mni",
    },
    {
      name: "Italiano (Italian)",
      bible_folder: "ita1927",
      language_code: "ita",
    },
    {
      name: "chiShona (Shona)",
      bible_folder: "sna",
      language_code: "sna",
    },
    {
      name: "Polski (Polish)",
      bible_folder: "polubg",
      language_code: "pol",
    },
    {
      name: "Bahasa Melayu (Malay)",
      bible_folder: "zlmKSZI",
      language_code: "zlm",
    },
  ];
  ("Rather than modifying this list, use: ");
  fn_name("ebible_languages_add");
  ("if you modify the above list, then run:");
  fn_name("ebible_languages_chapters_cache_refresh");
  return languages;
}
