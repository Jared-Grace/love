import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_globe_americas } from "./emoji_globe_americas.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_bible_languages_text() {
  "inside settings the gear already belongs to settings itself, so the languages entry wears a globe instead";
  let texts = {
    eng: " Choose languages",
    urd: " زبانیں منتخب کریں",
    tgl: " Pumili ng mga wika",
    spa: " Elegir idiomas",
    por: " Escolher idiomas",
    ind: " Pilih bahasa",
    fra: " Choisir les langues",
    jpn: " 言語を選ぶ",
    vie: " Chọn ngôn ngữ",
    swh: " Chagua lugha",
    ukr: " Вибрати мови",
    pol: " Wybierz języki",
    ron: " Alegeți limbile",
    deu: " Sprachen wählen",
    rus: " Выбрать языки",
    hin: " भाषाएँ चुनें",
    ben: " ভাষা বেছে নিন",
    cmn: " 选择语言",
    tam: " மொழிகளைத் தேர்ந்தெடுங்கள்",
    hat: " Chwazi lang yo",
    npi: " भाषाहरू छान्नुहोस्",
    translated_from: {
      urd: " Choose languages",
      tgl: " Choose languages",
      spa: " Choose languages",
      por: " Choose languages",
      ind: " Choose languages",
      fra: " Choose languages",
      jpn: " Choose languages",
      vie: " Choose languages",
      swh: " Choose languages",
      ukr: " Choose languages",
      pol: " Choose languages",
      ron: " Choose languages",
      deu: " Choose languages",
      rus: " Choose languages",
      hin: " Choose languages",
      ben: " Choose languages",
      cmn: " Choose languages",
      tam: " Choose languages",
      hat: " Choose languages",
      npi: " Choose languages",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_globe_americas();
  let text = text_combine(left, label);
  return text;
}
