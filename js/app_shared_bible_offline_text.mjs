import { app_shared_bible_offline_arrow_text } from "./app_shared_bible_offline_arrow_text.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_offline_text() {
  "What the way into keeping the bible on the device is called, in the language the reader of this app reads.";
  let texts = {
    eng: " Download for offline",
    urd: " آف لائن کے لیے ڈاؤن لوڈ کریں",
    tgl: " I-download para magamit nang offline",
    spa: " Descargar para usar sin conexión",
    por: " Baixar para usar sem internet",
    ind: " Unduh untuk dipakai tanpa internet",
    fra: " Télécharger pour lire sans internet",
    jpn: " オフライン用にダウンロード",
    vie: " Tải xuống để dùng ngoại tuyến",
    swh: " Pakua kwa matumizi bila intaneti",
    ukr: " Завантажити для роботи без інтернету",
    pol: " Pobierz do użytku bez internetu",
    ron: " Descărcați pentru folosire fără internet",
    deu: " Für offline herunterladen",
    rus: " Скачать для работы без интернета",
    hin: " बिना इंटरनेट के लिए डाउनलोड करें",
    ben: " ইন্টারনেট ছাড়া ব্যবহারের জন্য ডাউনলোড করুন",
    cmn: " 下载以便离线使用",
    tam: " இணையம் இல்லாமல் பயன்படுத்தப் பதிவிறக்குங்கள்",
    hat: " Telechaje pou san entènèt",
    npi: " इन्टरनेट बिना प्रयोग गर्न डाउनलोड गर्नुहोस्",
    translated_from: {
      urd: " Download for offline",
      tgl: " Download for offline",
      spa: " Download for offline",
      por: " Download for offline",
      ind: " Download for offline",
      fra: " Download for offline",
      jpn: " Download for offline",
      vie: " Download for offline",
      swh: " Download for offline",
      ukr: " Download for offline",
      pol: " Download for offline",
      ron: " Download for offline",
      deu: " Download for offline",
      rus: " Download for offline",
      hin: " Download for offline",
      ben: " Download for offline",
      cmn: " Download for offline",
      tam: " Download for offline",
      hat: " Download for offline",
      npi: " Download for offline",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let text = app_shared_bible_offline_arrow_text(label);
  return text;
}
