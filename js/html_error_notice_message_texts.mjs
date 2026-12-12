import { arguments_assert } from "./arguments_assert.mjs";
export function html_error_notice_message_texts() {
  arguments_assert(arguments, 0);
  ("what the could-not-start notice says, written out in every language an app here speaks to its reader in.");
  ("it says that it did not load and nothing about why. the person reading it did not ask for the app to break and cannot act on a stack of file names; the one who can is told separately, beside it, where this reader will never see it.");
  ("written out in every language rather than picked here, because this is page text baked in while the page is being built - so the language is decided by whoever is building it and handed in, not asked for at the moment of showing. a language this saying has not been written into yet gets the english, which is the same fallback every other saying here makes.");
  let r = {
    eng: "Sorry — this didn't finish loading.",
    urd: "معذرت — یہ پوری طرح کھل نہیں سکا۔",
    tgl: "Paumanhin — hindi ito natapos mag-load.",
    spa: "Lo sentimos — esto no terminó de cargar.",
    por: "Desculpe — isto não terminou de carregar.",
    ind: "Maaf — halaman ini belum selesai dimuat.",
    fra: "Désolé — le chargement n'a pas abouti.",
    jpn: "申し訳ありません — 読み込みが完了しませんでした。",
    vie: "Xin lỗi — trang này chưa tải xong.",
    swh: "Samahani — ukurasa huu haujamaliza kupakia.",
    ukr: "Вибачте — сторінка не завантажилася до кінця.",
    pol: "Przepraszamy — strona nie załadowała się do końca.",
    ron: "Ne pare rău — pagina nu s-a încărcat complet.",
    translated_from: {
      swh: "Sorry — this didn't finish loading.",
      ukr: "Sorry — this didn't finish loading.",
      pol: "Sorry — this didn't finish loading.",
      ron: "Sorry — this didn't finish loading.",
      vie: "Sorry — this didn't finish loading.",
      ind: "Sorry — this didn't finish loading.",
      fra: "Sorry — this didn't finish loading.",
      jpn: "Sorry — this didn't finish loading.",
      urd: "Sorry — this didn't finish loading.",
      tgl: "Sorry — this didn't finish loading.",
      spa: "Sorry — this didn't finish loading.",
      por: "Sorry — this didn't finish loading.",
      deu: "Sorry — this didn't finish loading.",
      rus: "Sorry — this didn't finish loading.",
      hin: "Sorry — this didn't finish loading.",
      ben: "Sorry — this didn't finish loading.",
      cmn: "Sorry — this didn't finish loading.",
      tam: "Sorry — this didn't finish loading.",
      hat: "Sorry — this didn't finish loading.",
      npi: "Sorry — this didn't finish loading.",
    },
    deu: "Entschuldigung — die Seite wurde nicht vollständig geladen.",
    rus: "Извините — страница загрузилась не полностью.",
    hin: "क्षमा करें — यह पूरी तरह लोड नहीं हुआ।",
    ben: "দুঃখিত — এটি পুরোপুরি লোড হয়নি।",
    cmn: "抱歉 — 页面没有完全加载。",
    tam: "மன்னிக்கவும் — இது முழுமையாக ஏற்றப்படவில்லை.",
    hat: "Padon — sa a pa t fin chaje nèt.",
    npi: "माफ गर्नुहोस् — यो पूरा लोड भएन।",
  };
  return r;
}
