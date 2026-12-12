import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_books } from "./emoji_books.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_bible_licences_text() {
  "What the way into the credits is called - said as what the reader will find rather than as the word licences, which is the name of the paperwork and not of the people.";
  let texts = {
    eng: " The Bibles here, and who gave them",
    urd: " یہاں کی بائبلیں، اور کن لوگوں نے دیں",
    tgl: " Ang mga Biblia rito, at kung sino ang nagbigay ng mga ito",
    spa: " Las Biblias de aquí y quién las dio",
    por: " As Bíblias daqui e quem as deu",
    ind: " Alkitab di sini, dan siapa yang memberikannya",
    fra: " Les Bibles ici, et qui les a données",
    jpn: " ここにある聖書と、提供してくれた人々",
    vie: " Các bản Kinh Thánh ở đây, và những người đã tặng",
    swh: " Biblia zilizo hapa, na waliozitoa",
    ukr: " Біблії тут і хто їх дав",
    pol: " Biblie tutaj i kto je udostępnił",
    ron: " Bibliile de aici și cine le-a dăruit",
    deu: " Die Bibeln hier und wer sie geschenkt hat",
    rus: " Библии здесь и кто их подарил",
    hin: " यहाँ की बाइबलें, और उन्हें किसने दिया",
    ben: " এখানকার বাইবেলগুলি, এবং কারা সেগুলি দিয়েছেন",
    cmn: " 这里的圣经，以及提供者",
    tam: " இங்குள்ள வேதாகமங்களும், அவற்றைக் கொடுத்தவர்களும்",
    hat: " Bib ki isit yo, ak moun ki te bay yo",
    npi: " यहाँका बाइबलहरू, र तिनलाई कसले दिए",
    translated_from: {
      urd: " The Bibles here, and who gave them",
      tgl: " The Bibles here, and who gave them",
      spa: " The Bibles here, and who gave them",
      por: " The Bibles here, and who gave them",
      ind: " The Bibles here, and who gave them",
      fra: " The Bibles here, and who gave them",
      jpn: " The Bibles here, and who gave them",
      vie: " The Bibles here, and who gave them",
      swh: " The Bibles here, and who gave them",
      ukr: " The Bibles here, and who gave them",
      pol: " The Bibles here, and who gave them",
      ron: " The Bibles here, and who gave them",
      deu: " The Bibles here, and who gave them",
      rus: " The Bibles here, and who gave them",
      hin: " The Bibles here, and who gave them",
      ben: " The Bibles here, and who gave them",
      cmn: " The Bibles here, and who gave them",
      tam: " The Bibles here, and who gave them",
      hat: " The Bibles here, and who gave them",
      npi: " The Bibles here, and who gave them",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_books();
  let text = text_combine(left, label);
  return text;
}
