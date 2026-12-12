import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_contact_prompt_text() {
  "What the panel for writing to the developer asks above the box, in the language the reader of this app reads.";
  "It asks rather than instructs, because nobody owes the developer a message and a reader who has nothing to say should be able to see that they may simply close it.";
  "The urdu says the one who made this rather than borrowing the english word for that trade. A reader learning english from this app is exactly the reader who would not yet know it.";
  arguments_assert(arguments, 0);
  let texts = {
    eng: "Is there anything you would like to tell the developer?",
    urd: "کیا آپ اسے بنانے والے کو کچھ بتانا چاہیں گے؟",
    tgl: "Mayroon ka bang gustong sabihin sa developer?",
    spa: "¿Hay algo que te gustaría decirle al desarrollador?",
    por: "Há algo que você gostaria de dizer ao desenvolvedor?",
    ind: "Adakah yang ingin kamu sampaikan kepada pengembang?",
    fra: "Voulez-vous dire quelque chose au développeur ?",
    jpn: "開発者に伝えたいことはありますか？",
    vie: "Bạn có điều gì muốn nói với nhà phát triển không?",
    swh: "Je, kuna jambo lolote ungependa kumwambia msanidi?",
    ukr: "Чи хочете ви щось сказати розробнику?",
    pol: "Czy chcesz coś przekazać twórcy aplikacji?",
    ron: "Doriți să-i spuneți ceva dezvoltatorului?",
    deu: "Möchten Sie dem Entwickler etwas sagen?",
    rus: "Хотите что-нибудь сказать разработчику?",
    hin: "क्या आप डेवलपर से कुछ कहना चाहेंगे?",
    ben: "আপনি কি ডেভেলপারকে কিছু বলতে চান?",
    cmn: "你有什么想对开发者说的吗？",
    tam: "உருவாக்குநரிடம் நீங்கள் சொல்ல விரும்புவது ஏதாவது உண்டா?",
    hat: "Èske gen yon bagay ou ta renmen di moun ki fè aplikasyon an?",
    npi: "के तपाईं विकासकर्तालाई केही भन्न चाहनुहुन्छ?",
    translated_from: {
      urd: "Is there anything you would like to tell the developer?",
      tgl: "Is there anything you would like to tell the developer?",
      spa: "Is there anything you would like to tell the developer?",
      por: "Is there anything you would like to tell the developer?",
      ind: "Is there anything you would like to tell the developer?",
      fra: "Is there anything you would like to tell the developer?",
      jpn: "Is there anything you would like to tell the developer?",
      vie: "Is there anything you would like to tell the developer?",
      swh: "Is there anything you would like to tell the developer?",
      ukr: "Is there anything you would like to tell the developer?",
      pol: "Is there anything you would like to tell the developer?",
      ron: "Is there anything you would like to tell the developer?",
      deu: "Is there anything you would like to tell the developer?",
      rus: "Is there anything you would like to tell the developer?",
      hin: "Is there anything you would like to tell the developer?",
      ben: "Is there anything you would like to tell the developer?",
      cmn: "Is there anything you would like to tell the developer?",
      tam: "Is there anything you would like to tell the developer?",
      hat: "Is there anything you would like to tell the developer?",
      npi: "Is there anything you would like to tell the developer?",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
