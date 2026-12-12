import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function html_button_biblehub_interlinear_kind() {
  "answers what its button says and where on biblehub it goes: {button_text, folder, ending}";
  "the way out to the verse with its original words set under the English ones, named in the language the reader of this app reads";
  "the page it opens is in English, and the button still says what it is for in the reader's own language. what a reader is deciding at the moment they look at a button is whether to go, and they cannot decide that in a language they are only here to start learning.";
  let texts = {
    eng: "Interlinear",
    urd: "لفظ بہ لفظ",
    tgl: "Interlinear",
    spa: "Interlineal",
    por: "Interlinear",
    ind: "Interlinear",
    fra: "Interlinéaire",
    jpn: "逐語対訳",
    vie: "Liên dòng",
    swh: "Neno kwa neno",
    ukr: "Інтерлінеар",
    pol: "Przekład interlinearny",
    ron: "Interliniar",
    deu: "Interlinear",
    rus: "Подстрочник",
    hin: "मूल-भाषा पंक्तिवार",
    ben: "মূল ভাষা লাইন ধরে",
    cmn: "原文对照",
    tam: "மூலமொழி வரிவரியாக",
    hat: "Entèlineyè",
    npi: "शब्द-शब्द अनुवाद",
    translated_from: {
      urd: "Interlinear",
      tgl: "Interlinear",
      spa: "Interlinear",
      por: "Interlinear",
      ind: "Interlinear",
      fra: "Interlinear",
      jpn: "Interlinear",
      vie: "Interlinear",
      swh: "Interlinear",
      ukr: "Interlinear",
      pol: "Interlinear",
      ron: "Interlinear",
      deu: "Interlinear",
      rus: "Interlinear",
      hin: "Interlinear",
      ben: "Interlinear",
      cmn: "Interlinear",
      tam: "Interlinear",
      hat: "Interlinear",
      npi: "Interlinear",
    },
  };
  let text = app_shared_text_reader_language(texts);
  let kind = {
    button_text: text,
    folder: "interlinear/",
    ending: "",
  };
  return kind;
}
