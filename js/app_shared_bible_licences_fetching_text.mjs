import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_licences_fetching_text() {
  "What the credits screen says while it is still on its way, in the language the reader of this app reads.";
  "It names who is being fetched rather than calling them the credits. A word that means an acknowledgement in English is a word for a confession in several other languages, and the plain saying - the people who gave these - is the one every language can carry.";
  let texts = {
    eng: "Fetching the credits",
    urd: "دینے والوں کی فہرست لائی جا رہی ہے",
    tgl: "Kinukuha ang mga pagkilala",
    spa: "Buscando los créditos",
    por: "Buscando os créditos",
    ind: "Mengambil daftar pemberi",
    fra: "Chargement des remerciements",
    jpn: "クレジットを取得しています",
    vie: "Đang tải phần ghi công",
    swh: "Tunaleta orodha ya waliotoa",
    ukr: "Завантажуємо подяки",
    pol: "Pobieranie informacji o autorach",
    ron: "Se încarcă mulțumirile",
    deu: "Die Angaben werden geladen",
    rus: "Загрузка сведений",
    hin: "श्रेय लाए जा रहे हैं",
    ben: "কৃতজ্ঞতা-তালিকা আনা হচ্ছে",
    cmn: "正在获取致谢名单",
    tam: "நன்றிக் குறிப்புகளைப் பெறுகிறோம்",
    hat: "N ap chache remèsiman yo",
    npi: "श्रेय ल्याउँदै",
    translated_from: {
      urd: "Fetching the credits",
      tgl: "Fetching the credits",
      spa: "Fetching the credits",
      por: "Fetching the credits",
      ind: "Fetching the credits",
      fra: "Fetching the credits",
      jpn: "Fetching the credits",
      vie: "Fetching the credits",
      swh: "Fetching the credits",
      ukr: "Fetching the credits",
      pol: "Fetching the credits",
      ron: "Fetching the credits",
      deu: "Fetching the credits",
      rus: "Fetching the credits",
      hin: "Fetching the credits",
      ben: "Fetching the credits",
      cmn: "Fetching the credits",
      tam: "Fetching the credits",
      hat: "Fetching the credits",
      npi: "Fetching the credits",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
