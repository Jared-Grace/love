import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_word_select_text_get() {
  "What the button that marks a tapped Bible word as one end of a phrase says, in the language the reader of this app reads.";
  let texts = {
    eng: "👆 Select",
    urd: "👆 منتخب کریں",
    tgl: "👆 Piliin",
    spa: "👆 Seleccionar",
    por: "👆 Selecionar",
    ind: "👆 Pilih",
    fra: "👆 Sélectionner",
    jpn: "👆 選択",
    vie: "👆 Chọn",
    swh: "👆 Chagua",
    ukr: "👆 Вибрати",
    pol: "👆 Zaznacz",
    ron: "👆 Selectați",
    deu: "👆 Auswählen",
    rus: "👆 Выбрать",
    hin: "👆 चुनें",
    ben: "👆 বেছে নিন",
    cmn: "👆 选择",
    tam: "👆 தேர்ந்தெடுங்கள்",
    hat: "👆 Chwazi",
    translated_from: {
      urd: "👆 Select",
      tgl: "👆 Select",
      spa: "👆 Select",
      por: "👆 Select",
      ind: "👆 Select",
      fra: "👆 Select",
      jpn: "👆 Select",
      vie: "👆 Select",
      swh: "👆 Select",
      ukr: "👆 Select",
      pol: "👆 Select",
      ron: "👆 Select",
      deu: "👆 Select",
      rus: "👆 Select",
      hin: "👆 Select",
      ben: "👆 Select",
      cmn: "👆 Select",
      tam: "👆 Select",
      hat: "👆 Select",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
