import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_passage_previous_text_get() {
  "What the button back to the passage before this one says, in the language the reader of this app reads.";
  let texts = {
    eng: "Previous passage",
    urd: "پچھلا حصہ",
    tgl: "Nakaraang bahagi",
    spa: "Pasaje anterior",
    por: "Passagem anterior",
    ind: "Perikop sebelumnya",
    fra: "Passage précédent",
    jpn: "前の箇所",
    vie: "Đoạn trước",
    swh: "Kifungu kilichotangulia",
    ukr: "Попередній уривок",
    pol: "Poprzedni fragment",
    ron: "Pasajul anterior",
    deu: "Vorheriger Abschnitt",
    rus: "Предыдущий отрывок",
    hin: "पिछला अंश",
    ben: "আগের অংশ",
    cmn: "上一段",
    tam: "முந்தைய பகுதி",
    hat: "Pasaj anvan an",
    translated_from: {
      urd: "Previous passage",
      tgl: "Previous passage",
      spa: "Previous passage",
      por: "Previous passage",
      ind: "Previous passage",
      fra: "Previous passage",
      jpn: "Previous passage",
      vie: "Previous passage",
      swh: "Previous passage",
      ukr: "Previous passage",
      pol: "Previous passage",
      ron: "Previous passage",
      deu: "Previous passage",
      rus: "Previous passage",
      hin: "Previous passage",
      ben: "Previous passage",
      cmn: "Previous passage",
      tam: "Previous passage",
      hat: "Previous passage",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
