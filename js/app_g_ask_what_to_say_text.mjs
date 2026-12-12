import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
export function app_g_ask_what_to_say_text() {
  "What stands over the replies after the person has just declined a topic, in the language the reader of the game reads.";
  "IT ASKS ABOUT SAYING AND NOT ABOUT DOING, which is the whole of why it is not the other question. The player has just been told no, and the two things open to them are both words - taking the no gracefully, or ending the conversation - so a line offering them something to do would read as offering a way around the no.";
  let texts = {
    eng: "What would you like to say?",
    urd: "آپ کیا کہنا چاہیں گے؟",
    tgl: "Ano ang gusto mong sabihin?",
    spa: "¿Qué te gustaría decir?",
    por: "O que você gostaria de dizer?",
    ind: "Apa yang ingin kamu katakan?",
    fra: "Que voulez-vous dire ?",
    jpn: "何と言いたいですか？",
    vie: "Bạn muốn nói gì?",
    swh: "Ungependa kusema nini?",
    ukr: "Що ви хочете сказати?",
    pol: "Co chcesz powiedzieć?",
    ron: "Ce doriți să spuneți?",
    deu: "Was möchten Sie sagen?",
    rus: "Что вы хотите сказать?",
    hin: "आप क्या कहना चाहेंगे?",
    ben: "আপনি কী বলতে চান?",
    cmn: "你想说什么？",
    tam: "நீங்கள் என்ன சொல்ல விரும்புகிறீர்கள்?",
    hat: "Kisa ou ta renmen di?",
    npi: "तपाईं के भन्न चाहनुहुन्छ?",
    translated_from: {
      urd: "What would you like to say?",
      tgl: "What would you like to say?",
      spa: "What would you like to say?",
      por: "What would you like to say?",
      ind: "What would you like to say?",
      fra: "What would you like to say?",
      jpn: "What would you like to say?",
      vie: "What would you like to say?",
      swh: "What would you like to say?",
      ukr: "What would you like to say?",
      pol: "What would you like to say?",
      ron: "What would you like to say?",
      deu: "What would you like to say?",
      rus: "What would you like to say?",
      hin: "What would you like to say?",
      ben: "What would you like to say?",
      cmn: "What would you like to say?",
      tam: "What would you like to say?",
      hat: "What would you like to say?",
      npi: "What would you like to say?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
