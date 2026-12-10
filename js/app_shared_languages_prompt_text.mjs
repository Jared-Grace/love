import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_languages_prompt_text() {
  "What the list of languages asks the reader, in the language the reader of this app reads.";
  let texts = {
    eng: "What language or languages you want the Bible verses to be translated into?",
    urd: "آپ بائبل کی آیات کا ترجمہ کن زبان یا زبانوں میں چاہتے ہیں؟",
    tgl: "Sa anong wika o mga wika mo gustong maisalin ang mga talata ng Biblia?",
    spa: "¿A qué idioma o idiomas quieres que se traduzcan los versículos de la Biblia?",
    por: "Para qual idioma ou idiomas você quer que os versículos da Bíblia sejam traduzidos?",
    ind: "Ke bahasa apa saja kamu ingin ayat-ayat Alkitab diterjemahkan?",
    fra: "Dans quelle langue ou quelles langues voulez-vous que les versets de la Bible soient traduits ?",
    jpn: "聖書の節をどの言語に翻訳しますか？（複数可）",
    vie: "Bạn muốn các câu Kinh Thánh được dịch sang một hay nhiều ngôn ngữ nào?",
    swh: "Ungependa mistari ya Biblia itafsiriwe katika lugha ipi au lugha zipi?",
    ukr: "Якою мовою або якими мовами ви хочете бачити переклад біблійних віршів?",
    pol: "Na jaki język lub języki chcesz tłumaczyć wersety Biblii?",
    ron: "În ce limbă sau limbi doriți să fie traduse versetele Bibliei?",
    deu: "In welche Sprache oder Sprachen sollen die Bibelverse übersetzt werden?",
    rus: "На какой язык или языки вы хотите перевести стихи Библии?",
    hin: "आप बाइबल के पदों का अनुवाद किस भाषा या भाषाओं में चाहते हैं?",
    ben: "আপনি বাইবেলের পদগুলি কোন ভাষা বা ভাষাগুলিতে অনুবাদ করাতে চান?",
    cmn: "你想把经文翻译成哪一种或哪几种语言？",
    tam: "வேதாகம வசனங்கள் எந்த மொழியில் அல்லது மொழிகளில் மொழிபெயர்க்கப்பட வேண்டும் என்று விரும்புகிறீர்கள்?",
    hat: "Nan ki lang oswa ki lang yo ou vle yo tradui vèsè Bib yo?",
    translated_from: {
      urd: "What language or languages you want the Bible verses to be translated into?",
      tgl: "What language or languages you want the Bible verses to be translated into?",
      spa: "What language or languages you want the Bible verses to be translated into?",
      por: "What language or languages you want the Bible verses to be translated into?",
      ind: "What language or languages you want the Bible verses to be translated into?",
      fra: "What language or languages you want the Bible verses to be translated into?",
      jpn: "What language or languages you want the Bible verses to be translated into?",
      vie: "What language or languages you want the Bible verses to be translated into?",
      swh: "What language or languages you want the Bible verses to be translated into?",
      ukr: "What language or languages you want the Bible verses to be translated into?",
      pol: "What language or languages you want the Bible verses to be translated into?",
      ron: "What language or languages you want the Bible verses to be translated into?",
      deu: "What language or languages you want the Bible verses to be translated into?",
      rus: "What language or languages you want the Bible verses to be translated into?",
      hin: "What language or languages you want the Bible verses to be translated into?",
      ben: "What language or languages you want the Bible verses to be translated into?",
      cmn: "What language or languages you want the Bible verses to be translated into?",
      tam: "What language or languages you want the Bible verses to be translated into?",
      hat: "What language or languages you want the Bible verses to be translated into?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
