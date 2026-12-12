import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function g_prayer_prompt() {
  "the prompt heading over the prayer choices on a prayer screen the FIRST time it is asked - what would you like to pray to God, in the language the reader of the game reads";
  "IT IS THE SAME QUESTION THE OTHER TWO ASK, a word apart - what you would like to do, what you would like to say, what you would like to pray. That is deliberate: a prayer screen is a turn like any other, and the player is the one taking it. So the Urdu is bent the same way theirs is, and a reader meets one question three times rather than three questions.";
  let texts = {
    eng: "What would you like to pray to God?",
    urd: "آپ خدا سے کیا دعا کرنا چاہیں گے؟",
    tgl: "Ano ang gusto mong ipanalangin sa Diyos?",
    spa: "¿Qué te gustaría orar a Dios?",
    por: "O que você gostaria de orar a Deus?",
    ind: "Apa yang ingin kamu doakan kepada Allah?",
    fra: "Que voulez-vous demander à Dieu dans la prière ?",
    jpn: "神に何を祈りたいですか？",
    vie: "Bạn muốn cầu nguyện điều gì với Đức Chúa Trời?",
    swh: "Ungependa kumwomba Mungu nini?",
    ukr: "Про що ви хочете помолитися Богу?",
    pol: "O co chcesz modlić się do Boga?",
    ron: "Ce doriți să-I spuneți lui Dumnezeu în rugăciune?",
    deu: "Was möchten Sie zu Gott beten?",
    rus: "О чём вы хотите помолиться Богу?",
    hin: "आप परमेश्वर से क्या प्रार्थना करना चाहेंगे?",
    ben: "আপনি ঈশ্বরের কাছে কী প্রার্থনা করতে চান?",
    cmn: "你想向神祷告什么？",
    tam: "தேவனிடம் நீங்கள் என்ன ஜெபிக்க விரும்புகிறீர்கள்?",
    hat: "Kisa ou ta renmen priye Bondye?",
    npi: "तपाईं परमेश्‍वरसँग के प्रार्थना गर्न चाहनुहुन्छ?",
    translated_from: {
      urd: "What would you like to pray to God?",
      tgl: "What would you like to pray to God?",
      spa: "What would you like to pray to God?",
      por: "What would you like to pray to God?",
      ind: "What would you like to pray to God?",
      fra: "What would you like to pray to God?",
      jpn: "What would you like to pray to God?",
      vie: "What would you like to pray to God?",
      swh: "What would you like to pray to God?",
      ukr: "What would you like to pray to God?",
      pol: "What would you like to pray to God?",
      ron: "What would you like to pray to God?",
      deu: "What would you like to pray to God?",
      rus: "What would you like to pray to God?",
      hin: "What would you like to pray to God?",
      ben: "What would you like to pray to God?",
      cmn: "What would you like to pray to God?",
      tam: "What would you like to pray to God?",
      hat: "What would you like to pray to God?",
      npi: "What would you like to pray to God?",
    },
  };
  let v = app_shared_text_reader_language(texts);
  return v;
}
