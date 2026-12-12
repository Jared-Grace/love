import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { app_shared_button_back_arrow } from "./app_shared_button_back_arrow.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_button_back_text() {
  "What the plain way out of a screen says, in the language the reader of this app reads, behind the arrow that already faces the way back for them.";
  let texts = {
    eng: " Back",
    urd: " واپس",
    tgl: " Bumalik",
    spa: " Atrás",
    por: " Voltar",
    ind: " Kembali",
    fra: " Retour",
    jpn: " 戻る",
    vie: " Quay lại",
    swh: " Rudi",
    ukr: " Назад",
    pol: " Wstecz",
    ron: " Înapoi",
    deu: " Zurück",
    rus: " Назад",
    hin: " वापस",
    ben: " ফিরে যান",
    cmn: " 返回",
    tam: " பின்செல்",
    hat: " Retounen",
    npi: " पछाडि",
    translated_from: {
      urd: " Back",
      tgl: " Back",
      spa: " Back",
      por: " Back",
      ind: " Back",
      fra: " Back",
      jpn: " Back",
      vie: " Back",
      swh: " Back",
      ukr: " Back",
      pol: " Back",
      ron: " Back",
      deu: " Back",
      rus: " Back",
      hin: " Back",
      ben: " Back",
      cmn: " Back",
      tam: " Back",
      hat: " Back",
      npi: " Back",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let facing = app_shared_button_back_arrow();
  let bt = text_combine(facing, label);
  return bt;
}
