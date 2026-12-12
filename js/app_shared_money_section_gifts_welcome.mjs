import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { property_set } from "./property_set.mjs";
export function app_shared_money_section_gifts_welcome() {
  "The part of what this app does with money that answers whether a reader is pressed to give.";
  "It names no schedule of asking, only the footing a gift stands on: given as the giver decided, never pressed out of them.";
  let texts = {
    eng: {
      title: "Gifts are welcome and there is never pressure to give",
      lines: [
        "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
      ],
    },
    urd: {
      title: "تحفے خوش آمدید ہیں اور دینے کا کبھی دباؤ نہیں",
      lines: [
        "جیسا آپ نے اپنے دل میں ٹھہرایا ہو ویسا دیجیے، نہ ناخوشی سے اور نہ اِس لیے کہ آپ پر زور ڈالا گیا (2 کرنتھیوں 9:7)۔",
      ],
    },
    tgl: {
      title:
        "Malugod na tinatanggap ang mga kaloob, at hindi ka kailanman pinipilit na magbigay",
      lines: [
        "Magbigay ayon sa ipinasya mo sa iyong sariling puso, hindi nang may pag-aatubili at hindi dahil pinilit ka (2 Corinto 9:7).",
      ],
    },
    spa: {
      title: "Las ofrendas son bienvenidas y nunca hay presión para dar",
      lines: [
        "Da como lo hayas decidido en tu corazón, no de mala gana ni porque te presionaron (2 Corintios 9:7).",
      ],
    },
    por: {
      title: "Ofertas são bem-vindas e nunca há pressão para dar",
      lines: [
        "Dê conforme decidiu em seu coração, não com tristeza nem porque foi pressionado (2 Coríntios 9:7).",
      ],
    },
    ind: {
      title:
        "Persembahan diterima dengan senang hati, dan tidak pernah ada paksaan untuk memberi",
      lines: [
        "Berilah menurut kerelaan hatimu sendiri, jangan dengan sedih hati atau karena paksaan (2 Korintus 9:7).",
      ],
    },
    fra: {
      title:
        "Les dons sont les bienvenus, et il n'y a jamais de pression pour donner",
      lines: [
        "Donnez comme vous l'avez décidé dans votre cœur, sans regret et sans contrainte (2 Corinthiens 9.7).",
      ],
    },
    jpn: {
      title: "献金は歓迎しますが、献げるよう迫ることは決してありません",
      lines: [
        "いやいやながらでも、強いられてでもなく、自分の心で決めたとおりに献げてください（コリント人への手紙第二 9:7）。",
      ],
    },
    vie: {
      title:
        "Chúng tôi vui lòng nhận quà tặng, và không bao giờ ép buộc ai phải dâng",
      lines: [
        "Hãy dâng theo điều bạn đã quyết định trong lòng, không miễn cưỡng và không vì bị ép buộc (2 Cô-rinh-tô 9:7).",
      ],
    },
    swh: {
      title: "Zawadi zinakaribishwa, na hakuna shinikizo kamwe la kutoa",
      lines: [
        "Toa kama ulivyokusudia moyoni mwako, si kwa huzuni wala si kwa kulazimishwa (2 Wakorintho 9:7).",
      ],
    },
    ukr: {
      title: "Дари вітаються, але ніхто ніколи не тисне, щоб ви давали",
      lines: [
        "Давайте так, як вирішили у своєму серці, не з жалем і не тому, що вас примушують (2 Коринтян 9:7).",
      ],
    },
    pol: {
      title: "Dary są mile widziane i nigdy nie ma presji, aby dawać",
      lines: [
        "Dawaj tak, jak postanowiłeś w swoim sercu, nie niechętnie i nie dlatego, że ktoś na ciebie naciskał (2 Koryntian 9:7).",
      ],
    },
    ron: {
      title: "Darurile sunt binevenite și nu există niciodată presiune să dați",
      lines: [
        "Dați cum ați hotărât în inima voastră, nu cu părere de rău și nu pentru că ați fost presați (2 Corinteni 9:7).",
      ],
    },
    deu: {
      title: "Gaben sind willkommen, und es gibt nie Druck zu geben",
      lines: [
        "Geben Sie, wie Sie es sich in Ihrem eigenen Herzen vorgenommen haben, nicht widerwillig und nicht unter Druck (2. Korinther 9,7).",
      ],
    },
    rus: {
      title:
        "Пожертвования приветствуются, и никто никогда не заставляет давать",
      lines: [
        "Давайте так, как решили в своём сердце, не с огорчением и не по принуждению (2 Коринфянам 9:7).",
      ],
    },
    hin: {
      title: "दान का स्वागत है, पर देने का कोई दबाव कभी नहीं",
      lines: [
        "जैसा आपने अपने मन में ठाना है वैसा दें, न कुढ़-कुढ़कर और न दबाव में (2 कुरिन्थियों 9:7)।",
      ],
    },
    ben: {
      title: "দান সাদরে গ্রহণ করা হয়, কিন্তু দেওয়ার কোনো চাপ কখনো নেই",
      lines: [
        "নিজের মনে যেমন ঠিক করেছেন তেমনই দিন, অনিচ্ছায় নয় এবং চাপে পড়ে নয় (২ করিন্থীয় ৯:৭)।",
      ],
    },
    cmn: {
      title: "欢迎奉献，但绝不施压",
      lines: [
        "按你心里所定的去奉献，不要勉强，也不要出于被逼（哥林多后书 9:7）。",
      ],
    },
    tam: {
      title:
        "காணிக்கைகள் வரவேற்கப்படுகின்றன; கொடுக்க ஒருபோதும் வற்புறுத்தல் இல்லை",
      lines: [
        "மனமில்லாமலும் கட்டாயத்தினாலும் அல்ல, உங்கள் இருதயத்தில் தீர்மானித்தபடியே கொடுங்கள் (2 கொரிந்தியர் 9:7).",
      ],
    },
    hat: {
      title: "Kado yo byenveni, e pa janm gen presyon pou bay",
      lines: [
        "Bay jan ou te deside nan kè w, pa ak rechiyans, ni paske yo fòse w (2 Korentyen 9:7).",
      ],
    },
    npi: {
      title: "उपहारहरू स्वागत छन्, र दिनको लागि कहिल्यै दबाब दिइँदैन",
      lines: [
        "आफ्नो हृदयमा जति दिने निर्णय गर्नुभएको छ, त्यति दिनुहोस्, अनिच्छाले होइन र कसैले दबाब दिएको कारणले होइन (२ कोरिन्थी ९:७)।",
      ],
    },
    translated_from: {
      urd: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      tgl: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      spa: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      por: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      ind: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      fra: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      jpn: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      vie: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      swh: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      ukr: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      pol: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      ron: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      deu: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      rus: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      hin: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      ben: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      cmn: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      tam: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      hat: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
      npi: {
        title: "Gifts are welcome and there is never pressure to give",
        lines: [
          "Give as you have decided in your own heart, not reluctantly and not because you were pressed (2 Corinthians 9:7).",
        ],
      },
    },
  };
  let section = app_shared_text_reader_language(texts);
  property_set(section, "verses", ["2 Corinthians 9:7"]);
  return section;
}
