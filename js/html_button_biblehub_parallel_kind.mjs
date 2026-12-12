import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function html_button_biblehub_parallel_kind() {
  "answers what its button says and where on biblehub it goes: {button_text, folder, ending}";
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
    deu: "Parallel",
    rus: "Параллельно",
    hin: "समानांतर",
    ben: "পাশাপাশি অনুবাদ",
    cmn: "译本对照",
    tam: "இணையாக",
    hat: "Paralèl",
    npi: "साथसाथै",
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
      deu: "Parallel",
      rus: "Parallel",
      hin: "Parallel",
      ben: "Parallel",
      cmn: "Parallel",
      tam: "Parallel",
      hat: "Parallel",
      npi: "Parallel",
    },
  };
  let text = app_shared_text_reader_language(texts);
  let kind = {
    button_text: text,
    folder: "",
    ending: "",
  };
  return kind;
}
