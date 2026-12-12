import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_g_ask_what_to_do_text() {
  "What stands over the buttons when the person in front of the player has finished speaking and it is the player's move, in the language the reader of the game reads.";
  "ONE SAYING COVERS BOTH PLACES IT WAS ASKED. It was typed out twice, a word apart - one screen asked what you would like to do and the other what you want to do - and neither difference was meant by anybody; a reader of another language would have had the two translated by two people and read them as two different questions.";
  "IT ASKS RATHER THAN TELLS, because every button under it is the player's own to press. The game never takes the turn for them, so the line above the turn should not read as an instruction either.";
  let texts = {
    eng: "What would you like to do?",
    urd: "آپ کیا کرنا چاہیں گے؟",
    tgl: "Ano ang gusto mong gawin?",
    spa: "¿Qué te gustaría hacer?",
    por: "O que você gostaria de fazer?",
    ind: "Apa yang ingin kamu lakukan?",
    fra: "Que voulez-vous faire ?",
    jpn: "何をしたいですか？",
    vie: "Bạn muốn làm gì?",
    swh: "Ungependa kufanya nini?",
    ukr: "Що ви хочете зробити?",
    pol: "Co chcesz zrobić?",
    ron: "Ce doriți să faceți?",
    deu: "Was möchten Sie tun?",
    rus: "Что вы хотите сделать?",
    hin: "आप क्या करना चाहेंगे?",
    ben: "আপনি কী করতে চান?",
    cmn: "你想做什么？",
    tam: "நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?",
    hat: "Kisa ou ta renmen fè?",
    npi: "तपाईं के गर्न चाहनुहुन्छ?",
    translated_from: {
      urd: "What would you like to do?",
      tgl: "What would you like to do?",
      spa: "What would you like to do?",
      por: "What would you like to do?",
      ind: "What would you like to do?",
      fra: "What would you like to do?",
      jpn: "What would you like to do?",
      vie: "What would you like to do?",
      swh: "What would you like to do?",
      ukr: "What would you like to do?",
      pol: "What would you like to do?",
      ron: "What would you like to do?",
      deu: "What would you like to do?",
      rus: "What would you like to do?",
      hin: "What would you like to do?",
      ben: "What would you like to do?",
      cmn: "What would you like to do?",
      tam: "What would you like to do?",
      hat: "What would you like to do?",
      npi: "What would you like to do?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
