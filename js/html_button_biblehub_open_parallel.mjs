import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { html_button_biblehub_open } from "./html_button_biblehub_open.mjs";
export function html_button_biblehub_open_parallel(
  parent,
  chapter_name,
  book_name,
  verse_number,
) {
  "the way out to the verse as the other English translations put it, side by side, named in the language the reader of this app reads";
  "its neighbour the interlinear says why the button is in the reader's language while the page it opens is in English";
  let texts = {
    eng: "Parallel",
    urd: "متوازی تراجم",
    tgl: "Magkaagapay",
    spa: "Paralelo",
    por: "Paralelo",
    ind: "Paralel",
    fra: "Parallèle",
    jpn: "対照",
    vie: "Song song",
    swh: "Sambamba",
    ukr: "Паралельно",
    pol: "Teksty równoległe",
    ron: "Texte paralele",
    translated_from: {
      urd: "Parallel",
      tgl: "Parallel",
      spa: "Parallel",
      por: "Parallel",
      ind: "Parallel",
      fra: "Parallel",
      jpn: "Parallel",
      vie: "Parallel",
      swh: "Parallel",
      ukr: "Parallel",
      pol: "Parallel",
      ron: "Parallel",
    },
  };
  let text = app_shared_text_reader_language(texts);
  html_button_biblehub_open({
    parent,
    book_name,
    chapter_name,
    verse_number,
    button_text: text,
    folder: "",
    ending: "",
  });
}
