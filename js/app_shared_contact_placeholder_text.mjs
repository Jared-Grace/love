import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { arguments_assert } from "./arguments_assert.mjs";
export function app_shared_contact_placeholder_text() {
  "What stands faintly inside the empty box for writing to the developer, in the language the reader of this app reads.";
  "Faint writing inside a box is the one piece of a page that vanishes the moment somebody starts to use it, so a reader who could not read it has no way to ask again what it said.";
  arguments_assert(arguments, 0);
  let texts = {
    eng: "Please write your message here",
    urd: "براہِ کرم اپنا پیغام یہاں لکھیں",
    tgl: "Pakisulat ang iyong mensahe rito",
    spa: "Por favor, escribe tu mensaje aquí",
    por: "Por favor, escreva sua mensagem aqui",
    ind: "Silakan tulis pesanmu di sini",
    fra: "Veuillez écrire votre message ici",
    jpn: "ここにメッセージを書いてください",
    vie: "Vui lòng viết tin nhắn của bạn ở đây",
    swh: "Tafadhali andika ujumbe wako hapa",
    ukr: "Будь ласка, напишіть своє повідомлення тут",
    pol: "Napisz tutaj swoją wiadomość",
    ron: "Vă rugăm să scrieți mesajul aici",
    deu: "Bitte schreiben Sie Ihre Nachricht hier",
    rus: "Пожалуйста, напишите ваше сообщение здесь",
    hin: "कृपया अपना संदेश यहाँ लिखें",
    ben: "অনুগ্রহ করে এখানে আপনার বার্তা লিখুন",
    cmn: "请在这里写下你的留言",
    tam: "உங்கள் செய்தியை இங்கே எழுதுங்கள்",
    hat: "Tanpri ekri mesaj ou isit la",
    npi: "कृपया आफ्नो सन्देश यहाँ लेख्नुहोस्",
    translated_from: {
      urd: "Please write your message here",
      tgl: "Please write your message here",
      spa: "Please write your message here",
      por: "Please write your message here",
      ind: "Please write your message here",
      fra: "Please write your message here",
      jpn: "Please write your message here",
      vie: "Please write your message here",
      swh: "Please write your message here",
      ukr: "Please write your message here",
      pol: "Please write your message here",
      ron: "Please write your message here",
      deu: "Please write your message here",
      rus: "Please write your message here",
      hin: "Please write your message here",
      ben: "Please write your message here",
      cmn: "Please write your message here",
      tam: "Please write your message here",
      hat: "Please write your message here",
      npi: "Please write your message here",
    },
  };
  let text = app_shared_text_reader_language(texts);
  return text;
}
