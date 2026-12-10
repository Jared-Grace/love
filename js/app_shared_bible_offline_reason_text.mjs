import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_offline_reason_text() {
  "What keeping a bible on a device gets the reader, in the language the reader of this app reads, so the offer says why it is worth taking.";
  let texts = {
    eng: "A saved language opens with no internet, and it opens faster",
    urd: "محفوظ کی گئی زبان انٹرنیٹ کے بغیر کھلتی ہے، اور جلدی کھلتی ہے",
    tgl: "Ang naka-save na wika ay nabubuksan kahit walang internet, at mas mabilis itong mabuksan",
    spa: "Un idioma guardado se abre sin internet, y se abre más rápido",
    por: "Um idioma guardado abre sem internet, e abre mais rápido",
    ind: "Bahasa yang disimpan bisa dibuka tanpa internet, dan terbuka lebih cepat",
    fra: "Une langue enregistrée s'ouvre sans internet, et elle s'ouvre plus vite",
    jpn: "保存した言語はインターネットなしで開け、より速く開きます",
    vie: "Ngôn ngữ đã lưu mở được khi không có internet, và mở nhanh hơn",
    swh: "Lugha iliyohifadhiwa hufunguka bila intaneti, na hufunguka haraka zaidi",
    ukr: "Збережена мова відкривається без інтернету і відкривається швидше",
    pol: "Zapisany język otwiera się bez internetu i otwiera się szybciej",
    ron: "O limbă salvată se deschide fără internet și se deschide mai repede",
    deu: "Eine gespeicherte Sprache öffnet sich ohne Internet, und sie öffnet sich schneller",
    rus: "Сохранённый язык открывается без интернета и открывается быстрее",
    hin: "सहेजी गई भाषा बिना इंटरनेट के खुलती है, और जल्दी खुलती है",
    ben: "সংরক্ষিত ভাষা ইন্টারনেট ছাড়াই খোলে, এবং আরও তাড়াতাড়ি খোলে",
    cmn: "已保存的语言不联网也能打开，而且打开得更快",
    tam: "சேமிக்கப்பட்ட மொழி இணையம் இல்லாமலும் திறக்கும், மேலும் வேகமாகத் திறக்கும்",
    hat: "Yon lang ki sove ouvri san entènèt, epi li ouvri pi vit",
    translated_from: {
      urd: "A saved language opens with no internet, and it opens faster",
      tgl: "A saved language opens with no internet, and it opens faster",
      spa: "A saved language opens with no internet, and it opens faster",
      por: "A saved language opens with no internet, and it opens faster",
      ind: "A saved language opens with no internet, and it opens faster",
      fra: "A saved language opens with no internet, and it opens faster",
      jpn: "A saved language opens with no internet, and it opens faster",
      vie: "A saved language opens with no internet, and it opens faster",
      swh: "A saved language opens with no internet, and it opens faster",
      ukr: "A saved language opens with no internet, and it opens faster",
      pol: "A saved language opens with no internet, and it opens faster",
      ron: "A saved language opens with no internet, and it opens faster",
      deu: "A saved language opens with no internet, and it opens faster",
      rus: "A saved language opens with no internet, and it opens faster",
      hin: "A saved language opens with no internet, and it opens faster",
      ben: "A saved language opens with no internet, and it opens faster",
      cmn: "A saved language opens with no internet, and it opens faster",
      tam: "A saved language opens with no internet, and it opens faster",
      hat: "A saved language opens with no internet, and it opens faster",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
