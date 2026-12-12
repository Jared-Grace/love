import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_search_by_name_text() {
  "What the box above a long list of names invites the reader to do, in the language the reader of this app reads.";
  "No little picture in it. It stands inside a box a reader types into rather than on a button, and a picture there would be read as something already typed.";
  let texts = {
    eng: "Search by name",
    urd: "نام سے تلاش کریں",
    tgl: "Maghanap ayon sa pangalan",
    spa: "Buscar por nombre",
    por: "Pesquisar por nome",
    ind: "Cari menurut nama",
    fra: "Rechercher par nom",
    jpn: "名前で検索",
    vie: "Tìm theo tên",
    swh: "Tafuta kwa jina",
    ukr: "Шукати за назвою",
    pol: "Szukaj po nazwie",
    ron: "Căutați după nume",
    deu: "Nach Namen suchen",
    rus: "Поиск по названию",
    hin: "नाम से खोजें",
    ben: "নাম দিয়ে খুঁজুন",
    cmn: "按名称搜索",
    tam: "பெயரால் தேடுங்கள்",
    hat: "Chèche pa non",
    npi: "नामद्वारा खोज्नुहोस्",
    translated_from: {
      urd: "Search by name",
      tgl: "Search by name",
      spa: "Search by name",
      por: "Search by name",
      ind: "Search by name",
      fra: "Search by name",
      jpn: "Search by name",
      vie: "Search by name",
      swh: "Search by name",
      ukr: "Search by name",
      pol: "Search by name",
      ron: "Search by name",
      deu: "Search by name",
      rus: "Search by name",
      hin: "Search by name",
      ben: "Search by name",
      cmn: "Search by name",
      tam: "Search by name",
      hat: "Search by name",
      npi: "Search by name",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
