import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_bread } from "./emoji_bread.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_money_text() {
  "What the way into the money page is called - said as the question a reader actually has, rather than as the word policy";
  let texts = {
    eng: " What happens with money here",
    urd: " یہاں پیسے کا کیا ہوتا ہے",
    tgl: " Ano ang nangyayari sa pera rito",
    spa: " Qué pasa con el dinero aquí",
    por: " O que acontece com o dinheiro aqui",
    ind: " Apa yang terjadi dengan uang di sini",
    fra: " Ce que devient l'argent ici",
    jpn: " ここでのお金の扱い",
    vie: " Tiền ở đây được dùng thế nào",
    swh: " Pesa inatumikaje hapa",
    ukr: " Що тут відбувається з грошима",
    pol: " Co dzieje się tutaj z pieniędzmi",
    ron: " Ce se întâmplă cu banii aici",
    deu: " Was hier mit Geld geschieht",
    rus: " Что здесь происходит с деньгами",
    hin: " यहाँ पैसे का क्या होता है",
    ben: " এখানে টাকার কী হয়",
    cmn: " 这里的钱怎么用",
    tam: " இங்கே பணம் எப்படிப் பயன்படுத்தப்படுகிறது",
    hat: " Sa ki rive ak lajan isit la",
    npi: " यहाँ पैसा केमा प्रयोग हुन्छ",
    translated_from: {
      urd: " What happens with money here",
      tgl: " What happens with money here",
      spa: " What happens with money here",
      por: " What happens with money here",
      ind: " What happens with money here",
      fra: " What happens with money here",
      jpn: " What happens with money here",
      vie: " What happens with money here",
      swh: " What happens with money here",
      ukr: " What happens with money here",
      pol: " What happens with money here",
      ron: " What happens with money here",
      deu: " What happens with money here",
      rus: " What happens with money here",
      hin: " What happens with money here",
      ben: " What happens with money here",
      cmn: " What happens with money here",
      tam: " What happens with money here",
      hat: " What happens with money here",
      npi: " What happens with money here",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_bread();
  let text = text_combine(left, label);
  return text;
}
