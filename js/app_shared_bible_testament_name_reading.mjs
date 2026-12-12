import { arguments_assert } from "./arguments_assert.mjs";
import { equal } from "./equal.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_testament_name_reading(name) {
  "What a testament is called in the book picker, in the language the reader of this app reads.";
  "Apart from the sections inside a testament only so that neither list grows past what can be read at once. A name that is not a testament is handed back as it is.";
  arguments_assert(arguments, 1);
  if (equal(name, "Old Testament")) {
    let texts = {
      eng: "Old Testament",
      urd: "پرانا عہد نامہ",
      tgl: "Lumang Tipan",
      translated_from: {
        urd: "Old Testament",
        tgl: "Old Testament",
      },
    };
    let r = app_shared_text_reader_language(texts);
    return r;
  }
  if (equal(name, "New Testament")) {
    let texts = {
      eng: "New Testament",
      urd: "نیا عہد نامہ",
      tgl: "Bagong Tipan",
      spa: "Nuevo Testamento",
      por: "Novo Testamento",
      ind: "Perjanjian Baru",
      fra: "Nouveau Testament",
      jpn: "新約聖書",
      vie: "Tân Ước",
      swh: "Agano Jipya",
      ukr: "Новий Завіт",
      pol: "Nowy Testament",
      ron: "Noul Testament",
      deu: "Neues Testament",
      rus: "Новый Завет",
      hin: "नया नियम",
      ben: "নতুন নিয়ম",
      cmn: "新约",
      tam: "புதிய ஏற்பாடு",
      hat: "Nouvo Testaman",
      npi: "नयाँ नियम",
      translated_from: {
        urd: "New Testament",
        tgl: "New Testament",
        spa: "New Testament",
        por: "New Testament",
        ind: "New Testament",
        fra: "New Testament",
        jpn: "New Testament",
        vie: "New Testament",
        swh: "New Testament",
        ukr: "New Testament",
        pol: "New Testament",
        ron: "New Testament",
        deu: "New Testament",
        rus: "New Testament",
        hin: "New Testament",
        ben: "New Testament",
        cmn: "New Testament",
        tam: "New Testament",
        hat: "New Testament",
        npi: "New Testament",
      },
    };
    let r2 = app_shared_text_reader_language(texts);
    return r2;
  }
  return name;
}
