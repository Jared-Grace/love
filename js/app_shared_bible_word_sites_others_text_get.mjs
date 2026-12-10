import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_word_sites_others_text_get() {
  "What the quiet label above the articles on sites the reader has not chosen yet says, in the language the reader of this app reads.";
  let texts = {
    eng: "Others:",
    urd: "دیگر:",
    tgl: "Iba pa:",
    spa: "Otros:",
    por: "Outros:",
    ind: "Lainnya:",
    fra: "Autres :",
    jpn: "その他：",
    vie: "Khác:",
    swh: "Nyingine:",
    ukr: "Інші:",
    pol: "Inne:",
    ron: "Altele:",
    deu: "Andere:",
    rus: "Другие:",
    hin: "अन्य:",
    ben: "অন্যান্য:",
    cmn: "其他：",
    tam: "மற்றவை:",
    hat: "Lòt yo:",
    translated_from: {
      urd: "Others:",
      tgl: "Others:",
      spa: "Others:",
      por: "Others:",
      ind: "Others:",
      fra: "Others:",
      jpn: "Others:",
      vie: "Others:",
      swh: "Others:",
      ukr: "Others:",
      pol: "Others:",
      ron: "Others:",
      deu: "Others:",
      rus: "Others:",
      hin: "Others:",
      ben: "Others:",
      cmn: "Others:",
      tam: "Others:",
      hat: "Others:",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
