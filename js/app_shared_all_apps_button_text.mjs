import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_all_apps_button_text() {
  "what the way back out to the page listing every app says, in the language the reader of this app reads. The little picture in front of it is chosen where the button is made, because a picture is the same in every language and these words are not.";
  let texts = {
    eng: " All apps",
    urd: " تمام ایپس",
    tgl: " Lahat ng app",
    spa: " Todas las aplicaciones",
    por: " Todos os aplicativos",
    ind: " Semua aplikasi",
    fra: " Toutes les applications",
    jpn: " すべてのアプリ",
    vie: " Tất cả ứng dụng",
    swh: " Programu zote",
    ukr: " Усі застосунки",
    pol: " Wszystkie aplikacje",
    ron: " Toate aplicațiile",
    deu: " Alle Apps",
    rus: " Все приложения",
    hin: " सभी ऐप",
    ben: " সব অ্যাপ",
    cmn: " 所有应用",
    tam: " எல்லா ஆப்களும்",
    hat: " Tout aplikasyon yo",
    translated_from: {
      urd: " All apps",
      tgl: " All apps",
      spa: " All apps",
      por: " All apps",
      ind: " All apps",
      fra: " All apps",
      jpn: " All apps",
      vie: " All apps",
      swh: " All apps",
      ukr: " All apps",
      pol: " All apps",
      ron: " All apps",
      deu: " All apps",
      rus: " All apps",
      hin: " All apps",
      ben: " All apps",
      cmn: " All apps",
      tam: " All apps",
      hat: " All apps",
    },
  };
  let label = app_shared_text_reader_language(texts);
  return label;
}
