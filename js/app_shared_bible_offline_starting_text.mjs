import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_offline_starting_text() {
  "What one language's row says in the moment between the press and the first thing arriving, in the language the reader of this app reads.";
  let texts = {
    eng: "Starting the download",
    urd: "ڈاؤن لوڈ شروع ہو رہا ہے",
    tgl: "Sinisimulan ang pag-download",
    spa: "Iniciando la descarga",
    por: "Iniciando o download",
    ind: "Memulai unduhan",
    fra: "Démarrage du téléchargement",
    jpn: "ダウンロードを開始しています",
    vie: "Đang bắt đầu tải xuống",
    swh: "Tunaanza kupakua",
    ukr: "Починаємо завантаження",
    pol: "Rozpoczynanie pobierania",
    ron: "Începe descărcarea",
    deu: "Der Download wird gestartet",
    rus: "Начинаем загрузку",
    hin: "डाउनलोड शुरू हो रहा है",
    ben: "ডাউনলোড শুরু হচ্ছে",
    cmn: "正在开始下载",
    tam: "பதிவிறக்கத்தைத் தொடங்குகிறோம்",
    hat: "N ap kòmanse telechajman an",
    translated_from: {
      urd: "Starting the download",
      tgl: "Starting the download",
      spa: "Starting the download",
      por: "Starting the download",
      ind: "Starting the download",
      fra: "Starting the download",
      jpn: "Starting the download",
      vie: "Starting the download",
      swh: "Starting the download",
      ukr: "Starting the download",
      pol: "Starting the download",
      ron: "Starting the download",
      deu: "Starting the download",
      rus: "Starting the download",
      hin: "Starting the download",
      ben: "Starting the download",
      cmn: "Starting the download",
      tam: "Starting the download",
      hat: "Starting the download",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
