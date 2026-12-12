import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_verses_order_prompt_text() {
  "What the card for putting chosen verses in an order asks above them, in the language the reader of this app reads.";
  "The card only appears once two or more verses are chosen, so the question arrives at the moment there is something to answer it with, and it has to say which of the two things on the screen it is asking about.";
  arguments_assert(arguments, 0);
  let texts = {
    eng: "What order do you want the verses in?",
    urd: "آپ آیات کو کس ترتیب میں چاہتے ہیں؟",
    tgl: "Sa anong pagkakasunod-sunod mo gusto ang mga talata?",
    spa: "¿En qué orden quieres los versículos?",
    por: "Em que ordem você quer os versículos?",
    ind: "Dalam urutan apa kamu ingin ayat-ayatnya?",
    fra: "Dans quel ordre voulez-vous les versets ?",
    jpn: "節をどの順に並べますか？",
    vie: "Bạn muốn các câu được sắp xếp theo thứ tự nào?",
    swh: "Ungependa mistari ipangwe kwa mpangilio upi?",
    ukr: "У якому порядку ви хочете бачити вірші?",
    pol: "W jakiej kolejności chcesz wersety?",
    ron: "În ce ordine doriți versetele?",
    deu: "In welcher Reihenfolge möchten Sie die Verse?",
    rus: "В каком порядке вы хотите видеть стихи?",
    hin: "आप पद किस क्रम में चाहते हैं?",
    ben: "আপনি পদগুলি কোন ক্রমে চান?",
    cmn: "你想让经文按什么顺序排列？",
    tam: "வசனங்கள் எந்த வரிசையில் இருக்க வேண்டும் என்று விரும்புகிறீர்கள்?",
    hat: "Nan ki lòd ou vle vèsè yo ye?",
    npi: "तपाईं पदहरू कुन क्रममा चाहनुहुन्छ?",
    translated_from: {
      urd: "What order do you want the verses in?",
      tgl: "What order do you want the verses in?",
      spa: "What order do you want the verses in?",
      por: "What order do you want the verses in?",
      ind: "What order do you want the verses in?",
      fra: "What order do you want the verses in?",
      jpn: "What order do you want the verses in?",
      vie: "What order do you want the verses in?",
      swh: "What order do you want the verses in?",
      ukr: "What order do you want the verses in?",
      pol: "What order do you want the verses in?",
      ron: "What order do you want the verses in?",
      deu: "What order do you want the verses in?",
      rus: "What order do you want the verses in?",
      hin: "What order do you want the verses in?",
      ben: "What order do you want the verses in?",
      cmn: "What order do you want the verses in?",
      tam: "What order do you want the verses in?",
      hat: "What order do you want the verses in?",
      npi: "What order do you want the verses in?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
