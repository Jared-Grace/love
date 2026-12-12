import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_search_books_text() {
  "What the box above the whole canon says it will look through, in the language the reader of this app reads.";
  "It names books rather than saying search, because the same box sits above the languages elsewhere in this app and a reader meeting both should be able to tell without pressing which one they are standing in front of.";
  let texts = {
    eng: "Search books",
    urd: "کتابیں تلاش کریں",
    tgl: "Maghanap ng mga aklat",
    spa: "Buscar libros",
    por: "Pesquisar livros",
    ind: "Cari kitab",
    fra: "Rechercher un livre",
    jpn: "書を検索",
    vie: "Tìm sách",
    swh: "Tafuta vitabu",
    ukr: "Шукати книги",
    pol: "Szukaj ksiąg",
    ron: "Căutați cărți",
    deu: "Bücher suchen",
    rus: "Поиск книг",
    hin: "पुस्तकें खोजें",
    ben: "বই খুঁজুন",
    cmn: "搜索书卷",
    tam: "புத்தகங்களைத் தேடுங்கள்",
    hat: "Chèche liv",
    npi: "पुस्तकहरू खोज्नुहोस्",
    translated_from: {
      urd: "Search books",
      tgl: "Search books",
      spa: "Search books",
      por: "Search books",
      ind: "Search books",
      fra: "Search books",
      jpn: "Search books",
      vie: "Search books",
      swh: "Search books",
      ukr: "Search books",
      pol: "Search books",
      ron: "Search books",
      deu: "Search books",
      rus: "Search books",
      hin: "Search books",
      ben: "Search books",
      cmn: "Search books",
      tam: "Search books",
      hat: "Search books",
      npi: "Search books",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
