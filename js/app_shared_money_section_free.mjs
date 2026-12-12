import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { property_set } from "./property_set.mjs";
export function app_shared_money_section_free() {
  "The part of what this app does with money that answers whether anything here has to be paid for.";
  "It stands first because it is the only part a reader who gives nothing needs, and they are most of the people this was built for.";
  let texts = {
    eng: {
      title: "Everything is free, and everything always will be",
      lines: [
        "Nothing requires payment.",
        "You will never be forced to pay to use anything.",
        "If you have no money to give, you still have access to everything.",
      ],
    },
    urd: {
      title: "سب کچھ مفت ہے، اور ہمیشہ مفت ہی رہے گا",
      lines: [
        "کسی چیز کے لیے ادائیگی ضروری نہیں۔",
        "آپ کو کچھ بھی استعمال کرنے کے لیے کبھی ادائیگی پر مجبور نہیں کیا جائے گا۔",
        "اگر آپ کے پاس دینے کے لیے پیسے نہیں ہیں، تب بھی ہر چیز آپ کے لیے کھلی ہے۔",
      ],
    },
    tgl: {
      title: "Libre ang lahat, at laging magiging libre ang lahat",
      lines: [
        "Walang anumang kailangang bayaran.",
        "Hindi ka kailanman pipilitin na magbayad para gumamit ng anuman.",
        "Kung wala kang perang maibibigay, magagamit mo pa rin ang lahat.",
      ],
    },
    spa: {
      title: "Todo es gratis, y siempre lo será",
      lines: [
        "Nada requiere pago.",
        "Nunca se te obligará a pagar para usar nada.",
        "Si no tienes dinero para dar, igual tienes acceso a todo.",
      ],
    },
    por: {
      title: "Tudo é gratuito, e sempre será",
      lines: [
        "Nada exige pagamento.",
        "Você nunca será obrigado a pagar para usar nada.",
        "Se você não tem dinheiro para dar, ainda tem acesso a tudo.",
      ],
    },
    ind: {
      title: "Semuanya gratis, dan akan selalu gratis",
      lines: [
        "Tidak ada yang harus dibayar.",
        "Kamu tidak akan pernah dipaksa membayar untuk memakai apa pun.",
        "Jika kamu tidak punya uang untuk diberikan, kamu tetap bisa memakai semuanya.",
      ],
    },
    fra: {
      title: "Tout est gratuit, et tout le sera toujours",
      lines: [
        "Rien n'est payant.",
        "Vous ne serez jamais obligé de payer pour utiliser quoi que ce soit.",
        "Si vous n'avez pas d'argent à donner, vous avez quand même accès à tout.",
      ],
    },
    jpn: {
      title: "すべて無料です。これからもずっと無料です",
      lines: [
        "支払いが必要なものは何もありません。",
        "何かを使うために支払いを強いられることは決してありません。",
        "献げるお金がなくても、すべてを使うことができます。",
      ],
    },
    vie: {
      title: "Mọi thứ đều miễn phí, và sẽ luôn miễn phí",
      lines: [
        "Không có gì phải trả tiền.",
        "Bạn sẽ không bao giờ bị buộc phải trả tiền để dùng bất cứ thứ gì.",
        "Nếu bạn không có tiền để dâng, bạn vẫn được dùng mọi thứ.",
      ],
    },
    swh: {
      title: "Kila kitu ni bure, na kitakuwa bure daima",
      lines: [
        "Hakuna kitu kinachohitaji malipo.",
        "Hutalazimishwa kamwe kulipa ili kutumia chochote.",
        "Kama huna pesa ya kutoa, bado unaweza kutumia kila kitu.",
      ],
    },
    ukr: {
      title: "Усе безкоштовне і завжди буде безкоштовним",
      lines: [
        "Ніщо не вимагає оплати.",
        "Вас ніколи не змусять платити, щоб чимось користуватися.",
        "Якщо у вас немає грошей, щоб дати, ви все одно маєте доступ до всього.",
      ],
    },
    pol: {
      title: "Wszystko jest za darmo i zawsze będzie",
      lines: [
        "Nic nie wymaga zapłaty.",
        "Nigdy nie będziesz zmuszony płacić, aby z czegoś korzystać.",
        "Jeśli nie masz pieniędzy, aby dać, nadal masz dostęp do wszystkiego.",
      ],
    },
    ron: {
      title: "Totul este gratuit și va fi mereu",
      lines: [
        "Nimic nu cere plată.",
        "Nu veți fi niciodată obligați să plătiți ca să folosiți ceva.",
        "Dacă nu aveți bani de dat, aveți totuși acces la tot.",
      ],
    },
    deu: {
      title: "Alles ist kostenlos, und alles wird es immer bleiben",
      lines: [
        "Nichts muss bezahlt werden.",
        "Sie werden nie gezwungen, für etwas zu bezahlen.",
        "Wenn Sie kein Geld zu geben haben, haben Sie trotzdem Zugang zu allem.",
      ],
    },
    rus: {
      title: "Всё бесплатно, и всегда будет бесплатно",
      lines: [
        "Ни за что не нужно платить.",
        "Вас никогда не заставят платить за то, чтобы чем-то пользоваться.",
        "Если у вас нет денег, чтобы дать, у вас всё равно есть доступ ко всему.",
      ],
    },
    hin: {
      title: "सब कुछ मुफ़्त है, और हमेशा रहेगा",
      lines: [
        "किसी चीज़ के लिए पैसे नहीं देने पड़ते।",
        "किसी भी चीज़ का उपयोग करने के लिए आपको कभी पैसे देने पर मजबूर नहीं किया जाएगा।",
        "अगर आपके पास देने को पैसे नहीं हैं, तब भी सब कुछ आपके लिए खुला है।",
      ],
    },
    ben: {
      title: "সবকিছু বিনামূল্যে, এবং সবসময় তাই থাকবে",
      lines: [
        "কোনো কিছুর জন্য টাকা দিতে হয় না।",
        "কোনো কিছু ব্যবহার করার জন্য আপনাকে কখনো টাকা দিতে বাধ্য করা হবে না।",
        "দেওয়ার মতো টাকা না থাকলেও সবকিছুই আপনার জন্য খোলা।",
      ],
    },
    cmn: {
      title: "一切都是免费的，而且永远免费",
      lines: [
        "任何东西都不用付钱。",
        "你永远不会被迫付钱才能使用任何东西。",
        "就算你没有钱可以奉献，一切也照样向你开放。",
      ],
    },
    tam: {
      title: "எல்லாமே இலவசம், எப்போதும் இலவசமாகவே இருக்கும்",
      lines: [
        "எதற்கும் பணம் செலுத்த வேண்டியதில்லை.",
        "எதையும் பயன்படுத்த நீங்கள் ஒருபோதும் பணம் செலுத்தக் கட்டாயப்படுத்தப்பட மாட்டீர்கள்.",
        "கொடுக்க உங்களிடம் பணம் இல்லாவிட்டாலும், எல்லாவற்றையும் நீங்கள் பயன்படுத்தலாம்.",
      ],
    },
    hat: {
      title: "Tout bagay gratis, e tout bagay ap toujou gratis",
      lines: [
        "Pa gen anyen ki mande pou w peye.",
        "Yo p ap janm fòse w peye pou w itilize anyen.",
        "Si ou pa gen lajan pou bay, ou toujou ka jwenn tout bagay.",
      ],
    },
    npi: {
      title: "सबै कुरा निःशुल्क छ, र सधैँ निःशुल्क रहनेछ",
      lines: [
        "कुनै कुराको लागि पैसा तिर्नुपर्दैन।",
        "कुनै कुरा प्रयोग गर्न तपाईंलाई कहिल्यै पैसा तिर्न बाध्य पारिनेछैन।",
        "तपाईंसँग दिन पैसा छैन भने पनि तपाईंले सबै कुरा प्रयोग गर्न सक्नुहुन्छ।",
      ],
    },
    translated_from: {
      urd: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      tgl: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      spa: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      por: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      ind: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      fra: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      jpn: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      vie: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      swh: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      ukr: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      pol: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      ron: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      deu: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      rus: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      hin: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      ben: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      cmn: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      tam: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      hat: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
      npi: {
        title: "Everything is free, and everything always will be",
        lines: [
          "Nothing requires payment.",
          "You will never be forced to pay to use anything.",
          "If you have no money to give, you still have access to everything.",
        ],
      },
    },
  };
  let section = app_shared_text_reader_language(texts);
  property_set(section, "verses", []);
  return section;
}
