import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_languages_selected_text() {
  "what heads the list of chosen languages while there is only one, so there is nothing to put in order, in the language the reader of this app reads";
  let texts = {
    eng: "Selected languages:",
    urd: "چنی ہوئی زبانیں:",
    tgl: "Mga napiling wika:",
    spa: "Idiomas elegidos:",
    por: "Idiomas escolhidos:",
    ind: "Bahasa yang dipilih:",
    fra: "Langues choisies :",
    jpn: "選んだ言語：",
    vie: "Ngôn ngữ đã chọn:",
    swh: "Lugha zilizochaguliwa:",
    ukr: "Вибрані мови:",
    pol: "Wybrane języki:",
    ron: "Limbi alese:",
    deu: "Gewählte Sprachen:",
    rus: "Выбранные языки:",
    hin: "चुनी गई भाषाएँ:",
    ben: "বেছে নেওয়া ভাষা:",
    cmn: "已选语言：",
    tam: "தேர்ந்தெடுக்கப்பட்ட மொழிகள்:",
    hat: "Lang ki chwazi yo:",
    translated_from: {
      urd: "Selected languages:",
      tgl: "Selected languages:",
      spa: "Selected languages:",
      por: "Selected languages:",
      ind: "Selected languages:",
      fra: "Selected languages:",
      jpn: "Selected languages:",
      vie: "Selected languages:",
      swh: "Selected languages:",
      ukr: "Selected languages:",
      pol: "Selected languages:",
      ron: "Selected languages:",
      deu: "Selected languages:",
      rus: "Selected languages:",
      hin: "Selected languages:",
      ben: "Selected languages:",
      cmn: "Selected languages:",
      tam: "Selected languages:",
      hat: "Selected languages:",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
