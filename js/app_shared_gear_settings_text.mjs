import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { app_shared_gear_text } from "./app_shared_gear_text.mjs";
export function app_shared_gear_settings_text() {
  "what the one gear on the reading bar says: the gear itself, and beside it the word for what it opens, in the language the reader of this app reads";
  "the gear is added after the word is chosen rather than written into each language's saying. a picture means the same thing to everybody who sees it, so writing it out once per language would be the same picture copied as many times as there are languages, and the copy that got missed would be the one nobody noticed";
  let texts = {
    eng: " Settings",
    urd: " ترتیبات",
    tgl: " Mga setting",
    spa: " Ajustes",
    por: " Configurações",
    ind: " Pengaturan",
    fra: " Paramètres",
    jpn: " 設定",
    vie: " Cài đặt",
    swh: " Mipangilio",
    ukr: " Налаштування",
    pol: " Ustawienia",
    ron: " Setări",
    deu: " Einstellungen",
    rus: " Настройки",
    hin: " सेटिंग्स",
    ben: " সেটিংস",
    cmn: " 设置",
    tam: " அமைப்புகள்",
    hat: " Paramèt",
    npi: " सेटिङहरू",
    translated_from: {
      urd: " Settings",
      tgl: " Settings",
      spa: " Settings",
      por: " Settings",
      ind: " Settings",
      fra: " Settings",
      jpn: " Settings",
      vie: " Settings",
      swh: " Settings",
      ukr: " Settings",
      pol: " Settings",
      ron: " Settings",
      deu: " Settings",
      rus: " Settings",
      hin: " Settings",
      ben: " Settings",
      cmn: " Settings",
      tam: " Settings",
      hat: " Settings",
      npi: " Settings",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let text = app_shared_gear_text(label);
  return text;
}
