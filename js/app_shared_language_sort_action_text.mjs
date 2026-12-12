import { app_shared_language_sort_by_name } from "./app_shared_language_sort_by_name.mjs";
import { equal } from "./equal.mjs";
import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_shared_language_sort_action_text(mode) {
  "What the button that changes the order of the languages says, while the languages stand in the order named here.";
  "It says what pressing it will do, never what has already happened. A button wearing the name of the state it is in is read as a thing to press to get that state, so a reader who wants their alphabet presses the button already saying A to Z and is handed the other order - and the only way back is to press the same button again. Naming the act instead means the words on the button and the result of touching it are the same sentence.";
  "So the branch is on the order the list is in NOW, and what comes back is the order it would be in after. The two are opposites, which is why they read the wrong way round if this is ever skimmed as a status.";
  "The order by name is not called A to Z in every language, and saying it that way in Urdu would name an alphabet the reader is not looking at. What the button promises is the reader's own alphabet, in their own order, so each language says it in its own terms rather than translating a pair of English letters.";
  let right = app_shared_language_sort_by_name();
  let by_name = equal(mode, right);
  if (by_name) {
    let spoken = {
      eng: "Sort by most speakers",
      urd: "سب سے زیادہ بولنے والوں کے مطابق ترتیب دیں",
      tgl: "Ayusin ayon sa pinakamaraming nagsasalita",
      spa: "Ordenar por más hablantes",
      por: "Ordenar por mais falantes",
      ind: "Urutkan menurut penutur terbanyak",
      fra: "Trier par nombre de locuteurs",
      jpn: "話者の多い順に並べる",
      vie: "Sắp xếp theo số người nói nhiều nhất",
      swh: "Panga kwa wazungumzaji wengi zaidi",
      ukr: "Спершу мови з найбільшою кількістю мовців",
      pol: "Sortuj według liczby mówiących",
      ron: "Sortați după numărul de vorbitori",
      deu: "Nach den meisten Sprechern sortieren",
      rus: "Сначала самые распространённые",
      hin: "सबसे ज़्यादा बोलने वालों के क्रम में",
      ben: "সবচেয়ে বেশি ভাষাভাষী অনুযায়ী সাজান",
      cmn: "按使用人数排序",
      tam: "அதிகம் பேசப்படுவதன்படி வரிசைப்படுத்து",
      hat: "Ranje dapre lang ki gen plis moun ki pale l",
      npi: "धेरै बोल्नेहरूको क्रममा मिलाउनुहोस्",
      translated_from: {
        urd: "Sort by most speakers",
        tgl: "Sort by most speakers",
        spa: "Sort by most speakers",
        por: "Sort by most speakers",
        ind: "Sort by most speakers",
        fra: "Sort by most speakers",
        jpn: "Sort by most speakers",
        vie: "Sort by most speakers",
        swh: "Sort by most speakers",
        ukr: "Sort by most speakers",
        pol: "Sort by most speakers",
        ron: "Sort by most speakers",
        deu: "Sort by most speakers",
        rus: "Sort by most speakers",
        hin: "Sort by most speakers",
        ben: "Sort by most speakers",
        cmn: "Sort by most speakers",
        tam: "Sort by most speakers",
        hat: "Sort by most speakers",
        npi: "Sort by most speakers",
      },
    };
    let s = app_shared_text_reader_language(spoken);
    return s;
  }
  let alphabetical = {
    eng: "Sort A to Z",
    urd: "حروفِ تہجی کے مطابق ترتیب دیں",
    tgl: "Ayusin mula A hanggang Z",
    spa: "Ordenar de la A a la Z",
    por: "Ordenar de A a Z",
    ind: "Urutkan A sampai Z",
    fra: "Trier de A à Z",
    jpn: "A〜Z順に並べる",
    vie: "Sắp xếp từ A đến Z",
    swh: "Panga kutoka A hadi Z",
    ukr: "За абеткою",
    pol: "Sortuj od A do Z",
    ron: "Sortați de la A la Z",
    deu: "Von A bis Z sortieren",
    rus: "По алфавиту",
    hin: "वर्णक्रम में",
    ben: "বর্ণানুক্রমে সাজান",
    cmn: "按字母排序",
    tam: "A முதல் Z வரை வரிசைப்படுத்து",
    hat: "Ranje de A rive Z",
    npi: "A देखि Z सम्म मिलाउनुहोस्",
    translated_from: {
      urd: "Sort A to Z",
      tgl: "Sort A to Z",
      spa: "Sort A to Z",
      por: "Sort A to Z",
      ind: "Sort A to Z",
      fra: "Sort A to Z",
      jpn: "Sort A to Z",
      vie: "Sort A to Z",
      swh: "Sort A to Z",
      ukr: "Sort A to Z",
      pol: "Sort A to Z",
      ron: "Sort A to Z",
      deu: "Sort A to Z",
      rus: "Sort A to Z",
      hin: "Sort A to Z",
      ben: "Sort A to Z",
      cmn: "Sort A to Z",
      tam: "Sort A to Z",
      hat: "Sort A to Z",
      npi: "Sort A to Z",
    },
  };
  let a = app_shared_text_reader_language(alphabetical);
  return a;
}
