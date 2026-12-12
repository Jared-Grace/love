import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_contact_send_text() {
  "What the button that carries a message to the developer says, in the language the reader of this app reads.";
  "It begins with a space, because a little picture of an envelope stands in front of it and the gap between the two belongs to the words rather than to the picture. A language wanting no gap can say so by leaving it out.";
  arguments_assert(arguments, 0);
  let texts = {
    eng: " Send",
    urd: " بھیجیں",
    tgl: " Ipadala",
    spa: " Enviar",
    por: " Enviar",
    ind: " Kirim",
    fra: " Envoyer",
    jpn: " 送信",
    vie: " Gửi",
    swh: " Tuma",
    ukr: " Надіслати",
    pol: " Wyślij",
    ron: " Trimiteți",
    deu: " Senden",
    rus: " Отправить",
    hin: " भेजें",
    ben: " পাঠান",
    cmn: " 发送",
    tam: " அனுப்பு",
    hat: " Voye",
    npi: " पठाउनुहोस्",
    translated_from: {
      urd: " Send",
      tgl: " Send",
      spa: " Send",
      por: " Send",
      ind: " Send",
      fra: " Send",
      jpn: " Send",
      vie: " Send",
      swh: " Send",
      ukr: " Send",
      pol: " Send",
      ron: " Send",
      deu: " Send",
      rus: " Send",
      hin: " Send",
      ben: " Send",
      cmn: " Send",
      tam: " Send",
      hat: " Send",
      npi: " Send",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
