import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function html_button_biblehub_commentary_kind() {
  "answers what its button says and where on biblehub it goes: {button_text, folder, ending}";
  "the way out to what the commentators said about the verse, named in the language the reader of this app reads";
  "its neighbour the interlinear says why the button is in the reader's language while the page it opens is in English";
  let texts = {
    eng: "Commentary",
    urd: "تفسیر",
    tgl: "Komentaryo",
    spa: "Comentario",
    por: "Comentário",
    ind: "Tafsiran",
    fra: "Commentaire",
    jpn: "注解",
    vie: "Giải nghĩa",
    swh: "Ufafanuzi",
    ukr: "Коментар",
    pol: "Komentarz",
    ron: "Comentariu",
    deu: "Kommentar",
    rus: "Комментарий",
    hin: "टीका",
    ben: "ব্যাখ্যা",
    cmn: "注释",
    tam: "விளக்கவுரை",
    hat: "Kòmantè",
    npi: "टिप्पणी",
    translated_from: {
      urd: "Commentary",
      tgl: "Commentary",
      spa: "Commentary",
      por: "Commentary",
      ind: "Commentary",
      fra: "Commentary",
      jpn: "Commentary",
      vie: "Commentary",
      swh: "Commentary",
      ukr: "Commentary",
      pol: "Commentary",
      ron: "Commentary",
      deu: "Commentary",
      rus: "Commentary",
      hin: "Commentary",
      ben: "Commentary",
      cmn: "Commentary",
      tam: "Commentary",
      hat: "Commentary",
      npi: "Commentary",
    },
  };
  let text = app_shared_text_reader_language(texts);
  let kind = {
    button_text: text,
    folder: "",
    ending: "#commentary",
  };
  return kind;
}
