import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { property_set } from "./property_set.mjs";
export function app_shared_money_section_why_receive() {
  "The part of what this app does with money that answers why anything is received at all, when everything here is free.";
  let texts = {
    eng: {
      title: "Then why receive anything at all?",
      lines: [
        "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
        "The ox is fed so it can keep producing for others.",
        "Freely given gifts, never demanded ones, can provide for ministers of God.",
      ],
    },
    urd: {
      title: "تو پھر کچھ لیا ہی کیوں جاتا ہے؟",
      lines: [
        "دائیں چلتے ہوئے بیل کا منہ نہ باندھ (استثنا 25:4، اور پولوس یہی بات کام کرنے والوں کے بارے میں دوبارہ کہتا ہے، 1 تیمتھیس 5:18)۔",
        "بیل کو کھلایا جاتا ہے تاکہ وہ دوسروں کے لیے کام کرتا رہ سکے۔",
        "خوشی سے دیے ہوئے تحفے، کبھی مانگے ہوئے نہیں، خدا کے خادموں کی پرورش کر سکتے ہیں۔",
      ],
    },
    tgl: {
      title: "Kung gayon, bakit pa tumatanggap ng anuman?",
      lines: [
        "Huwag busalan ang baka habang gumigiik ito ng butil (Deuteronomio 25:4, at inulit ito ni Pablo tungkol sa mga manggagawa sa 1 Timoteo 5:18).",
        "Pinapakain ang baka para patuloy itong makapagbunga para sa iba.",
        "Ang mga kaloob na kusang ibinigay, hindi kailanman hiningi nang sapilitan, ay maaaring tumustos sa mga lingkod ng Diyos.",
      ],
    },
    spa: {
      title: "Entonces, ¿por qué recibir algo?",
      lines: [
        "No le pongas bozal al buey mientras trilla el grano (Deuteronomio 25:4, y Pablo lo repite sobre los obreros en 1 Timoteo 5:18).",
        "Al buey se le alimenta para que siga produciendo para otros.",
        "Las ofrendas dadas libremente, nunca exigidas, pueden sostener a los ministros de Dios.",
      ],
    },
    por: {
      title: "Então por que receber alguma coisa?",
      lines: [
        "Não amordace o boi enquanto ele debulha o grão (Deuteronômio 25:4, e Paulo repete isso sobre os trabalhadores em 1 Timóteo 5:18).",
        "O boi é alimentado para continuar produzindo para os outros.",
        "Ofertas dadas livremente, nunca exigidas, podem sustentar os ministros de Deus.",
      ],
    },
    ind: {
      title: "Lalu mengapa menerima apa pun?",
      lines: [
        "Jangan memberangus mulut lembu yang sedang mengirik (Ulangan 25:4, dan Paulus mengatakannya lagi tentang para pekerja dalam 1 Timotius 5:18).",
        "Lembu itu diberi makan agar dapat terus menghasilkan bagi orang lain.",
        "Persembahan yang diberikan dengan sukarela, tidak pernah dituntut, dapat memenuhi kebutuhan para pelayan Allah.",
      ],
    },
    fra: {
      title: "Alors pourquoi recevoir quoi que ce soit ?",
      lines: [
        "Tu n'emmuselleras pas le bœuf quand il foule le grain (Deutéronome 25.4, et Paul le redit au sujet des ouvriers en 1 Timothée 5.18).",
        "Le bœuf est nourri pour qu'il continue à produire pour les autres.",
        "Des dons faits librement, jamais exigés, peuvent pourvoir aux besoins des serviteurs de Dieu.",
      ],
    },
    jpn: {
      title: "では、なぜ何かを受け取るのですか？",
      lines: [
        "脱穀をしている牛に口籠をはめてはならない（申命記 25:4。パウロもテモテへの手紙第一 5:18で働き手について同じことを言っています）。",
        "牛は、他の人のために働き続けられるよう食べさせてもらいます。",
        "強いられたものではなく、自由に献げられた献金が、神に仕える人々を支えることができます。",
      ],
    },
    vie: {
      title: "Vậy tại sao lại nhận gì cả?",
      lines: [
        "Đừng khớp miệng con bò đang đạp lúa (Phục Truyền 25:4, và Phao-lô nói lại điều này về người làm công trong 1 Ti-mô-thê 5:18).",
        "Con bò được cho ăn để nó tiếp tục làm việc cho người khác.",
        "Những món quà được dâng cách tự nguyện, không bao giờ bị đòi hỏi, có thể nuôi những người hầu việc Đức Chúa Trời.",
      ],
    },
    swh: {
      title: "Basi kwa nini kupokea chochote?",
      lines: [
        "Usimfunge maksai kinywa anapopura nafaka (Kumbukumbu La Torati 25:4, na Paulo anasema hivyo tena kuhusu watenda kazi katika 1 Timotheo 5:18).",
        "Maksai hulishwa ili aendelee kuzalisha kwa ajili ya wengine.",
        "Zawadi zinazotolewa kwa hiari, kamwe si za kudaiwa, zinaweza kuwatunza watumishi wa Mungu.",
      ],
    },
    ukr: {
      title: "Тоді навіщо взагалі щось приймати?",
      lines: [
        "Не зав'язуй рота волові, коли він молотить (Повторення Закону 25:4; Павло повторює це про працівників у 1 Тимофія 5:18).",
        "Вола годують, щоб він і далі працював для інших.",
        "Дари, дані добровільно, а не вимагані, можуть забезпечити Божих служителів.",
      ],
    },
    pol: {
      title: "Dlaczego więc w ogóle cokolwiek przyjmować?",
      lines: [
        "Nie zawiązuj pyska wołowi, gdy młóci zboże (Powtórzonego Prawa 25:4; Paweł powtarza to o pracownikach w 1 Tymoteusza 5:18).",
        "Wół jest karmiony, aby mógł dalej pracować dla innych.",
        "Dary dawane dobrowolnie, nigdy wymuszane, mogą utrzymywać sługi Boże.",
      ],
    },
    ron: {
      title: "Atunci de ce să primim ceva?",
      lines: [
        "Să nu legi gura boului când treieră grâul (Deuteronom 25:4; Pavel o spune din nou despre lucrători în 1 Timotei 5:18).",
        "Boul este hrănit ca să poată continua să lucreze pentru alții.",
        "Darurile date de bunăvoie, niciodată cele cerute cu forța, pot întreține pe slujitorii lui Dumnezeu.",
      ],
    },
    deu: {
      title: "Warum dann überhaupt etwas annehmen?",
      lines: [
        "Du sollst dem Ochsen, der da drischt, nicht das Maul verbinden (5. Mose 25,4, und Paulus sagt es noch einmal von den Arbeitern in 1. Timotheus 5,18).",
        "Der Ochse wird gefüttert, damit er weiter für andere arbeiten kann.",
        "Freiwillig gegebene Gaben, nie geforderte, können für Diener Gottes sorgen.",
      ],
    },
    rus: {
      title: "Тогда зачем вообще что-то принимать?",
      lines: [
        "Не заграждай рта волу, когда он молотит (Второзаконие 25:4, и Павел повторяет это о работниках в 1 Тимофею 5:18).",
        "Вола кормят, чтобы он мог и дальше трудиться для других.",
        "Добровольные пожертвования, а не требуемые, могут обеспечивать служителей Божьих.",
      ],
    },
    hin: {
      title: "फिर कुछ लेते ही क्यों हैं?",
      lines: [
        "दाँवनी करते हुए बैल का मुँह न बाँधना (व्यवस्थाविवरण 25:4, और पौलुस यही बात काम करने वालों के लिए 1 तीमुथियुस 5:18 में फिर कहता है)।",
        "बैल को खिलाया जाता है ताकि वह दूसरों के लिए काम करता रहे।",
        "माँगे गए नहीं, बल्कि अपनी इच्छा से दिए गए दान परमेश्वर के सेवकों का भरण-पोषण कर सकते हैं।",
      ],
    },
    ben: {
      title: "তাহলে কিছু নেওয়াই বা কেন?",
      lines: [
        "শস্য মাড়াই করার সময় বলদের মুখে জালতি বেঁধো না (দ্বিতীয় বিবরণ ২৫:৪, এবং পৌল কর্মীদের বিষয়ে ১ তীমথিয় ৫:১৮ পদে আবার একই কথা বলেন)।",
        "বলদকে খাওয়ানো হয় যাতে সে অন্যদের জন্য কাজ করে যেতে পারে।",
        "চেয়ে নেওয়া নয়, স্বেচ্ছায় দেওয়া দান ঈশ্বরের সেবকদের ভরণপোষণ করতে পারে।",
      ],
    },
    cmn: {
      title: "那为什么还要接受奉献？",
      lines: [
        "牛在场上踹谷的时候，不可笼住它的嘴（申命记 25:4，保罗在提摩太前书 5:18 也用这话说到做工的人）。",
        "喂牛是为了让它能继续为别人出力。",
        "甘心乐意的奉献，而不是被索取的，可以供养神的仆人。",
      ],
    },
    tam: {
      title: "அப்படியானால் ஏன் எதையாவது பெற வேண்டும்?",
      lines: [
        "போரடிக்கிற மாட்டின் வாயைக் கட்டாதே (உபாகமம் 25:4; வேலையாட்களைக் குறித்து 1 தீமோத்தேயு 5:18-இல் பவுலும் இதையே சொல்கிறார்).",
        "மாடு மற்றவர்களுக்காகத் தொடர்ந்து உழைக்கும்படி அதற்கு உணவு கொடுக்கப்படுகிறது.",
        "கேட்டுப் பெறப்பட்டவை அல்ல, மனமுவந்து கொடுக்கப்பட்ட காணிக்கைகள் தேவனுடைய ஊழியர்களைப் பராமரிக்கலாம்.",
      ],
    },
    hat: {
      title: "Alò poukisa resevwa anyen ditou?",
      lines: [
        "Pa mare bouch bèf la pandan l ap bat grenn yo (Detewonòm 25:4, e Pòl di l ankò pou travayè yo nan 1 Timote 5:18).",
        "Yo bay bèf la manje pou li ka kontinye travay pou lòt moun.",
        "Kado yo bay ak bon kè, pa kado yo mande, ka okipe sèvitè Bondye yo.",
      ],
    },
    npi: {
      title: "त्यसो भए किन केही लिने?",
      lines: [
        "दाइँ गरिरहेको गोरुको मुख नबाँध्नू (व्यवस्था २५:४, र पावलले १ तिमोथी ५:१८ मा कामदारहरूको बारेमा यही कुरा फेरि भन्छन्)।",
        "गोरुलाई खुवाइन्छ, ताकि त्यसले अरूको लागि उब्जाइरहन सकोस्।",
        "माग गरिएका होइन, सित्तैमा दिइएका उपहारहरूले परमेश्‍वरका सेवकहरूको हेरचाह गर्न सक्छन्।",
      ],
    },
    translated_from: {
      urd: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      tgl: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      spa: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      por: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      ind: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      fra: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      jpn: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      vie: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      swh: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      ukr: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      pol: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      ron: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      deu: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      rus: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      hin: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      ben: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      cmn: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      tam: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      hat: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
      npi: {
        title: "Then why receive anything at all?",
        lines: [
          "Do not muzzle the ox while it treads out the grain (Deuteronomy 25:4, and Paul says it again of workers in 1 Timothy 5:18).",
          "The ox is fed so it can keep producing for others.",
          "Freely given gifts, never demanded ones, can provide for ministers of God.",
        ],
      },
    },
  };
  let section = app_shared_text_reader_language(texts);
  property_set(section, "verses", ["Deuteronomy 25:4", "1 Timothy 5:18"]);
  return section;
}
