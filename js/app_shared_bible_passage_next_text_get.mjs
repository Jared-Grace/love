import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_passage_next_text_get() {
  "What the button on to the passage after this one says, in the language the reader of this app reads. A passage is the group of verses one explanation covers, and these screens show a whole one at a time, so going on goes on by a passage.";
  let texts = {
    eng: "Next passage",
    urd: "اگلا حصہ",
    tgl: "Susunod na bahagi",
    spa: "Pasaje siguiente",
    por: "Próxima passagem",
    ind: "Perikop berikutnya",
    fra: "Passage suivant",
    jpn: "次の箇所",
    vie: "Đoạn tiếp theo",
    swh: "Kifungu kinachofuata",
    ukr: "Наступний уривок",
    pol: "Następny fragment",
    ron: "Pasajul următor",
    deu: "Nächster Abschnitt",
    rus: "Следующий отрывок",
    hin: "अगला अंश",
    ben: "পরের অংশ",
    cmn: "下一段",
    tam: "அடுத்த பகுதி",
    hat: "Pasaj apre a",
    translated_from: {
      urd: "Next passage",
      tgl: "Next passage",
      spa: "Next passage",
      por: "Next passage",
      ind: "Next passage",
      fra: "Next passage",
      jpn: "Next passage",
      vie: "Next passage",
      swh: "Next passage",
      ukr: "Next passage",
      pol: "Next passage",
      ron: "Next passage",
      deu: "Next passage",
      rus: "Next passage",
      hin: "Next passage",
      ben: "Next passage",
      cmn: "Next passage",
      tam: "Next passage",
      hat: "Next passage",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
