import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_information } from "./emoji_information.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_about_text() {
  "What the way into what this app is standing on is called, in the language the reader of this app reads.";
  let texts = {
    eng: " About",
    urd: " تعارف",
    tgl: " Tungkol dito",
    spa: " Acerca de",
    por: " Sobre",
    ind: " Tentang",
    fra: " À propos",
    jpn: " このアプリについて",
    vie: " Giới thiệu",
    swh: " Kuhusu",
    ukr: " Про застосунок",
    pol: " O aplikacji",
    ron: " Despre",
    deu: " Über uns",
    rus: " О нас",
    hin: " परिचय",
    ben: " পরিচিতি",
    cmn: " 关于",
    tam: " பற்றி",
    hat: " Konsènan",
    npi: " बारेमा",
    translated_from: {
      urd: " About",
      tgl: " About",
      spa: " About",
      por: " About",
      ind: " About",
      fra: " About",
      jpn: " About",
      vie: " About",
      swh: " About",
      ukr: " About",
      pol: " About",
      ron: " About",
      deu: " About",
      rus: " About",
      hin: " About",
      ben: " About",
      cmn: " About",
      tam: " About",
      hat: " About",
      npi: " About",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_information();
  let text = text_combine(left, label);
  return text;
}
