import { text_combine_3 } from "./text_combine_3.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_book_open } from "./emoji_book_open.mjs";
export function app_shared_bible_chapter_whole_text_get() {
  "What the button out of one verse into the whole chapter around it says, in the language the reader of this app reads.";
  "The whole saying per language, and the open book put in front of it afterwards. Urdu bends the word for whole to the thing it describes - a chapter takes one form and a verse takes another - so the pair of sayings here differ in both their words, which is exactly what a phrase assembled from a word for whole and a word for chapter could not do.";
  let texts = {
    eng: "Whole chapter",
    urd: "پورا باب",
    tgl: "Buong kabanata",
    spa: "Capítulo completo",
    por: "Capítulo inteiro",
    ind: "Seluruh pasal",
    fra: "Chapitre entier",
    jpn: "章全体",
    vie: "Cả chương",
    swh: "Sura nzima",
    ukr: "Увесь розділ",
    pol: "Cały rozdział",
    ron: "Tot capitolul",
    deu: "Ganzes Kapitel",
    rus: "Вся глава",
    hin: "पूरा अध्याय",
    ben: "পুরো অধ্যায়",
    cmn: "整章",
    tam: "முழு அதிகாரம்",
    hat: "Tout chapit la",
    npi: "पूरै अध्याय",
    translated_from: {
      urd: "Whole chapter",
      tgl: "Whole chapter",
      spa: "Whole chapter",
      por: "Whole chapter",
      ind: "Whole chapter",
      fra: "Whole chapter",
      jpn: "Whole chapter",
      vie: "Whole chapter",
      swh: "Whole chapter",
      ukr: "Whole chapter",
      pol: "Whole chapter",
      ron: "Whole chapter",
      deu: "Whole chapter",
      rus: "Whole chapter",
      hin: "Whole chapter",
      ben: "Whole chapter",
      cmn: "Whole chapter",
      tam: "Whole chapter",
      hat: "Whole chapter",
      npi: "Whole chapter",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let book = emoji_book_open();
  let text = text_combine_3(book, " ", label);
  return text;
}
