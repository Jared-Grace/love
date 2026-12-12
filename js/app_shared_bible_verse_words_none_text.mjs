import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_bible_verse_words_none_text() {
  "What stands where one bible's words would have gone, when that bible printed no words for this verse and another bible being read did.";
  "It is short because it does not have to carry the whole story. The reader is looking at the same verse in another bible on the line above or below, with words in it, so the question the long note downstairs has to answer - is this verse missing, or is the app broken - is already answered by what is next to it.";
  "It says the bible rather than the verse is what has nothing, because that is the true part. The verse is in the Bible; these translators had nothing to put here, and a reader who reads it the other way round would come away believing scripture is missing.";
  "The words carry this on their own, before any colour does. A reader with no colour, a reader being read to out loud, and a reader who has copied the line into a message all get the whole of it from the sentence; the grey it is drawn in is a second telling for the reader who has it, and never the only one.";
  let texts = {
    eng: "This Bible has no words for this verse.",
    urd: "اِس بائبل میں اِس آیت کے لیے کوئی الفاظ نہیں ہیں۔",
    tgl: "Walang salita ang Bibliang ito para sa talatang ito.",
    spa: "Esta Biblia no tiene palabras para este versículo.",
    por: "Esta Bíblia não tem palavras para este versículo.",
    ind: "Alkitab ini tidak memuat kata-kata untuk ayat ini.",
    fra: "Cette Bible n'a pas de mots pour ce verset.",
    jpn: "この聖書にはこの節の言葉がありません。",
    vie: "Bản Kinh Thánh này không có chữ cho câu này.",
    swh: "Biblia hii haina maneno kwa mstari huu.",
    ukr: "У цій Біблії немає слів для цього вірша.",
    pol: "Ta Biblia nie ma słów dla tego wersetu.",
    ron: "Această Biblie nu are cuvinte pentru acest verset.",
    deu: "Diese Bibel hat keine Worte für diesen Vers.",
    rus: "В этой Библии нет слов для этого стиха.",
    hin: "इस बाइबल में इस पद के लिए कोई शब्द नहीं हैं।",
    ben: "এই বাইবেলে এই পদের জন্য কোনো শব্দ নেই।",
    cmn: "这本圣经里没有这节经文。",
    tam: "இந்த வேதாகமத்தில் இந்த வசனத்துக்கு வார்த்தைகள் இல்லை.",
    hat: "Bib sa a pa gen mo pou vèsè sa a.",
    npi: "यो बाइबलमा यो पदका लागि कुनै शब्द छैन।",
    translated_from: {
      urd: "This Bible has no words for this verse.",
      tgl: "This Bible has no words for this verse.",
      spa: "This Bible has no words for this verse.",
      por: "This Bible has no words for this verse.",
      ind: "This Bible has no words for this verse.",
      fra: "This Bible has no words for this verse.",
      jpn: "This Bible has no words for this verse.",
      vie: "This Bible has no words for this verse.",
      swh: "This Bible has no words for this verse.",
      ukr: "This Bible has no words for this verse.",
      pol: "This Bible has no words for this verse.",
      ron: "This Bible has no words for this verse.",
      deu: "This Bible has no words for this verse.",
      rus: "This Bible has no words for this verse.",
      hin: "This Bible has no words for this verse.",
      ben: "This Bible has no words for this verse.",
      cmn: "This Bible has no words for this verse.",
      tam: "This Bible has no words for this verse.",
      hat: "This Bible has no words for this verse.",
      npi: "This Bible has no words for this verse.",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
