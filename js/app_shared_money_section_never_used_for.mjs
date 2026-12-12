import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { property_set } from "./property_set.mjs";
export function app_shared_money_section_never_used_for() {
  "The part of what this app does with money that answers what a gift will never go to, and what happens if more arrives than the work needs.";
  "The answer to too much is written down here rather than left to be decided when it happens, because that is the moment a promise is worth least if it was never made.";
  let texts = {
    eng: {
      title: "What a gift is never used for",
      lines: [
        "Never profit.",
        "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
        "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
        "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
      ],
    },
    urd: {
      title: "تحفہ کن کاموں میں کبھی نہیں لایا جاتا",
      lines: [
        "نفع کے لیے کبھی نہیں۔",
        "کلامِ مُقدّس کہتا ہے کہ پیسے کے لالچی نہ ہوں (1 تیمتھیس 3:3)، اِس لیے ہمارا مقصد اپنے آپ کو امیر بنانا نہیں۔ آج بہت سے لوگ بھوکے اور سخت ضرورت میں ہیں، اِتنے کہ ہم اپنے لیے نفع جمع نہیں کر سکتے۔",
        "یہ بھی ہمارا مقصد نہیں کہ آپ کا تحفہ لے کر آپ کی طرف سے کسی اور مقصد کے لیے دے دیں۔",
        "اگر کام کی ضرورت سے زیادہ آ جائے تو ہم تحفے لینا بند کر دیتے ہیں، یا حصہ ڈالنے والوں میں سے اور لوگوں کو اجرت دینے لگتے ہیں۔ ہم فرق اپنے پاس نہیں رکھتے، اور آپ کے پیسے وہاں نہیں بھیجتے جہاں آپ نے نہیں چُنا۔",
      ],
    },
    tgl: {
      title: "Kung saan hindi kailanman ginagamit ang isang kaloob",
      lines: [
        "Hindi kailanman para sa tubo.",
        "Sinasabi ng Kasulatan na huwag maging sakim sa salapi (1 Timoteo 3:3), kaya hindi namin layunin na payamanin ang aming sarili. Napakaraming tao ang nagugutom at may agarang pangangailangan ngayon para mag-ipon kami ng tubo para sa aming sarili.",
        "Hindi rin namin layunin na tanggapin ang iyong kaloob at ibigay ito sa ibang layunin para sa iyo.",
        "Kung higit ang dumating kaysa sa kailangan ng gawain, hihinto kami sa pagtanggap ng mga kaloob, o palalawakin namin kung sino ang binabayaran sa mga taong tumutulong. Hindi namin itinatago ang sobra, at hindi namin ipinapadala ang iyong pera sa lugar na hindi mo pinili.",
      ],
    },
    spa: {
      title: "Para qué nunca se usa una ofrenda",
      lines: [
        "Nunca para ganancia.",
        "La Escritura dice que no seamos codiciosos del dinero (1 Timoteo 3:3), así que nuestro propósito no es enriquecernos. Hoy hay demasiadas personas con hambre y en necesidad urgente como para guardar ganancias para nosotros.",
        "Tampoco es nuestro propósito recibir tu ofrenda y darla a otro propósito en tu nombre.",
        "Si llega más de lo que la obra necesita, dejamos de recibir ofrendas, o ampliamos a quién se le paga entre las personas que contribuyen. No nos quedamos con la diferencia, y no enviamos tu dinero a un lugar que tú no elegiste.",
      ],
    },
    por: {
      title: "Para que uma oferta nunca é usada",
      lines: [
        "Nunca para lucro.",
        "A Escritura diz para não sermos gananciosos por dinheiro (1 Timóteo 3:3), então nosso propósito não é ficar ricos. Há gente demais com fome e em necessidade urgente hoje para guardarmos lucro para nós mesmos.",
        "Também não é nosso propósito receber sua oferta e repassá-la para outro propósito em seu nome.",
        "Se chegar mais do que a obra precisa, paramos de receber ofertas, ou ampliamos quem é pago entre as pessoas que contribuem. Não ficamos com a diferença, e não enviamos seu dinheiro para um lugar que você não escolheu.",
      ],
    },
    ind: {
      title: "Untuk apa persembahan tidak pernah dipakai",
      lines: [
        "Tidak pernah untuk keuntungan.",
        "Firman Tuhan berkata jangan menjadi hamba uang (1 Timotius 3:3), jadi tujuan kami bukan memperkaya diri. Terlalu banyak orang yang lapar dan sangat membutuhkan saat ini sehingga kami tidak boleh menimbun keuntungan bagi diri sendiri.",
        "Tujuan kami juga bukan menerima persembahanmu lalu memberikannya untuk tujuan lain atas namamu.",
        "Jika yang masuk lebih banyak daripada yang dibutuhkan pekerjaan ini, kami berhenti menerima persembahan, atau kami menambah orang yang dibayar di antara mereka yang ikut bekerja. Kami tidak menyimpan kelebihannya, dan kami tidak mengirim uangmu ke tempat yang tidak kamu pilih.",
      ],
    },
    fra: {
      title: "Ce à quoi un don ne sert jamais",
      lines: [
        "Jamais au profit.",
        "L'Écriture dit de ne pas être attaché à l'argent (1 Timothée 3.3), donc notre but n'est pas de nous enrichir. Il y a aujourd'hui trop de gens qui ont faim et sont dans un besoin urgent pour que nous amassions du profit pour nous-mêmes.",
        "Notre but n'est pas non plus de recevoir votre don pour le donner à une autre cause en votre nom.",
        "S'il arrive plus que ce dont le travail a besoin, nous arrêtons de recevoir des dons, ou nous payons davantage de personnes parmi celles qui contribuent. Nous ne gardons pas la différence, et nous n'envoyons pas votre argent là où vous ne l'avez pas choisi.",
      ],
    },
    jpn: {
      title: "献金が決して使われないこと",
      lines: [
        "利益のためには決して使いません。",
        "聖書は金銭を貪らないようにと言っています（テモテへの手紙第一 3:3）。ですから私たちの目的は自分を豊かにすることではありません。今日、飢えて差し迫った必要の中にいる人があまりにも多く、私たちが自分のために利益を蓄えることはできません。",
        "また、あなたの献金を受け取って、あなたに代わって別の目的に回すことも私たちの目的ではありません。",
        "働きに必要な額より多く集まったら、献金の受け取りをやめるか、働きに加わる人々の中で報酬を受ける人を広げます。差額を自分のものにすることも、あなたが選んでいない所にお金を送ることもしません。",
      ],
    },
    vie: {
      title: "Quà tặng không bao giờ được dùng vào việc gì",
      lines: [
        "Không bao giờ để kiếm lời.",
        "Kinh Thánh dạy đừng tham tiền (1 Ti-mô-thê 3:3), nên mục đích của chúng tôi không phải là làm giàu cho mình. Ngày nay có quá nhiều người đói khổ và đang rất cần giúp đỡ, nên chúng tôi không tích trữ lợi nhuận cho riêng mình.",
        "Mục đích của chúng tôi cũng không phải là nhận quà của bạn rồi thay bạn đem tặng cho một mục đích khác.",
        "Nếu nhận được nhiều hơn công việc cần, chúng tôi sẽ ngừng nhận quà, hoặc trả công cho thêm những người đang cùng góp sức. Chúng tôi không giữ phần dư, và không gửi tiền của bạn đến nơi bạn không chọn.",
      ],
    },
    swh: {
      title: "Zawadi haitumiki kamwe kwa nini",
      lines: [
        "Kamwe si kwa faida.",
        "Maandiko yanasema tusiwe wapenda fedha (1 Timotheo 3:3), kwa hiyo kusudi letu si kujitajirisha. Leo kuna watu wengi mno wenye njaa na wenye mahitaji ya haraka, hatuwezi kujiwekea faida.",
        "Pia si kusudi letu kupokea zawadi yako na kuitoa kwa kusudi lingine kwa niaba yako.",
        "Kama kinachoingia ni zaidi ya kazi inavyohitaji, tunaacha kupokea zawadi, au tunaongeza wanaolipwa miongoni mwa watu wanaochangia kazi. Hatubaki na ziada, wala hatupeleki pesa yako mahali ambapo hukuchagua.",
      ],
    },
    ukr: {
      title: "На що дар ніколи не йде",
      lines: [
        "Ніколи на прибуток.",
        "Писання каже не бути жадібним до грошей (1 Тимофія 3:3), тож наша мета — не збагатитися. Сьогодні надто багато голодних людей і людей у нагальній потребі, щоб ми збирали прибуток для себе.",
        "Також наша мета — не отримати ваш дар і віддати його від вашого імені на якусь іншу мету.",
        "Якщо надходить більше, ніж потрібно для роботи, ми перестаємо приймати дари або платимо ширшому колу людей, які роблять внесок. Ми не залишаємо різницю собі і не відсилаємо ваші гроші туди, куди ви не вибрали.",
      ],
    },
    pol: {
      title: "Na co dar nigdy nie jest przeznaczany",
      lines: [
        "Nigdy na zysk.",
        "Pismo mówi, aby nie być chciwym na pieniądze (1 Tymoteusza 3:3), więc naszym celem nie jest wzbogacenie się. Dziś zbyt wielu ludzi jest głodnych i w pilnej potrzebie, abyśmy gromadzili zysk dla siebie.",
        "Naszym celem nie jest też przyjęcie twojego daru i przekazanie go w twoim imieniu na jakiś inny cel.",
        "Jeśli wpływa więcej, niż potrzebuje praca, przestajemy przyjmować dary albo poszerzamy grono opłacanych osób spośród tych, którzy w niej pomagają. Nie zatrzymujemy różnicy i nie wysyłamy twoich pieniędzy tam, gdzie tego nie wybrałeś.",
      ],
    },
    ron: {
      title: "Pentru ce nu este folosit niciodată un dar",
      lines: [
        "Niciodată pentru profit.",
        "Scriptura spune să nu fim lacomi de bani (1 Timotei 3:3), deci scopul nostru nu este să ne îmbogățim. Astăzi sunt prea mulți oameni flămânzi și în nevoie urgentă ca să strângem profit pentru noi.",
        "Nu este nici scopul nostru să primim darul vostru și să-l dăm în numele vostru pentru alt scop.",
        "Dacă vine mai mult decât are nevoie lucrarea, încetăm să primim daruri sau lărgim cercul celor plătiți dintre cei care contribuie. Nu păstrăm diferența și nu trimitem banii voștri undeva unde nu ați ales.",
      ],
    },
    deu: {
      title: "Wofür eine Gabe nie verwendet wird",
      lines: [
        "Niemals für Gewinn.",
        "Die Schrift sagt, nicht geldgierig zu sein (1. Timotheus 3,3), darum ist es nicht unser Ziel, uns selbst reich zu machen. Heute hungern zu viele Menschen und sind in dringender Not, als dass wir Gewinn für uns selbst sammeln dürften.",
        "Es ist auch nicht unser Ziel, Ihre Gabe anzunehmen und sie in Ihrem Namen für einen anderen Zweck weiterzugeben.",
        "Wenn mehr hereinkommt, als die Arbeit braucht, nehmen wir keine Gaben mehr an, oder wir bezahlen mehr der Menschen, die mitarbeiten. Wir behalten den Unterschied nicht, und wir schicken Ihr Geld nicht irgendwohin, wo Sie es nicht gewählt haben.",
      ],
    },
    rus: {
      title: "На что пожертвование никогда не идёт",
      lines: [
        "Никогда не на прибыль.",
        "Писание говорит не быть сребролюбивым (1 Тимофею 3:3), поэтому наша цель не в том, чтобы обогатиться. Сегодня слишком много людей голодает и находится в острой нужде, чтобы мы копили прибыль для себя.",
        "Наша цель также не в том, чтобы принять ваше пожертвование и отдать его от вашего имени на какую-то другую цель.",
        "Если приходит больше, чем нужно для работы, мы перестаём принимать пожертвования или платим большему числу людей, которые участвуют в работе. Мы не оставляем разницу себе и не отправляем ваши деньги туда, куда вы не выбирали.",
      ],
    },
    hin: {
      title: "दान किस काम में कभी नहीं लगाया जाता",
      lines: [
        "मुनाफ़े में कभी नहीं।",
        "पवित्रशास्त्र कहता है कि पैसे का लोभी न हो (1 तीमुथियुस 3:3), इसलिए हमारा उद्देश्य खुद को धनी बनाना नहीं है। आज बहुत-से लोग भूखे हैं और बड़ी ज़रूरत में हैं, इसलिए हम अपने लिए मुनाफ़ा जमा नहीं कर सकते।",
        "हमारा उद्देश्य यह भी नहीं है कि आपका दान लेकर आपकी ओर से किसी और काम में दे दें।",
        "अगर काम की ज़रूरत से ज़्यादा आता है, तो हम दान लेना बंद कर देते हैं, या योगदान देने वालों में से और लोगों को मेहनताना देते हैं। हम बचा हुआ अपने पास नहीं रखते, और आपका पैसा ऐसी जगह नहीं भेजते जिसे आपने नहीं चुना।",
      ],
    },
    ben: {
      title: "দান কখনো কোন কাজে ব্যবহার করা হয় না",
      lines: [
        "কখনো মুনাফার জন্য নয়।",
        "শাস্ত্র বলে, টাকার লোভী হয়ো না (১ তীমথিয় ৩:৩), তাই নিজেদের ধনী করা আমাদের উদ্দেশ্য নয়। আজ অনেক মানুষ ক্ষুধার্ত ও জরুরি অভাবে আছে, তাই আমরা নিজেদের জন্য মুনাফা জমিয়ে রাখতে পারি না।",
        "আপনার দান নিয়ে আপনার হয়ে অন্য কোনো উদ্দেশ্যে দিয়ে দেওয়াও আমাদের উদ্দেশ্য নয়।",
        "কাজের প্রয়োজনের চেয়ে বেশি এলে আমরা দান নেওয়া বন্ধ করি, অথবা যাঁরা অবদান রাখছেন তাঁদের মধ্যে আরও বেশি মানুষকে পারিশ্রমিক দিই। বাড়তি অংশ আমরা নিজেরা রাখি না, এবং আপনার টাকা এমন কোথাও পাঠাই না যা আপনি বেছে নেননি।",
      ],
    },
    cmn: {
      title: "奉献绝不会用在哪里",
      lines: [
        "绝不用来牟利。",
        "圣经说不要贪财（提摩太前书 3:3），所以我们的目的不是让自己富有。今天有太多人在挨饿、急需帮助，我们不能为自己积攒利润。",
        "我们的目的也不是收下你的奉献，再替你转给别的用途。",
        "如果收到的超过工作所需，我们就停止接受奉献，或者让更多参与贡献的人得到报酬。多出来的我们不会留下，也不会把你的钱送到你没有选择的地方。",
      ],
    },
    tam: {
      title: "காணிக்கை ஒருபோதும் எதற்குப் பயன்படுத்தப்படாது",
      lines: [
        "ஒருபோதும் லாபத்துக்காக அல்ல.",
        "பண ஆசை கூடாது என்று வேதம் சொல்கிறது (1 தீமோத்தேயு 3:3); ஆகவே எங்களைப் பணக்காரர்களாக்குவது எங்கள் நோக்கம் அல்ல. இன்று பசியோடும் அவசரத் தேவையோடும் இருப்பவர்கள் மிக அதிகம்; எங்களுக்காக லாபத்தைச் சேர்த்து வைக்க முடியாது.",
        "உங்கள் காணிக்கையைப் பெற்று, உங்கள் சார்பாக வேறொரு நோக்கத்துக்குக் கொடுப்பதும் எங்கள் நோக்கம் அல்ல.",
        "வேலைக்குத் தேவையானதைவிட அதிகம் வந்தால், காணிக்கை பெறுவதை நிறுத்துவோம், அல்லது பங்களிப்பவர்களில் ஊதியம் பெறுபவர்களை அதிகரிப்போம். மீதியை நாங்கள் வைத்துக்கொள்ள மாட்டோம், நீங்கள் தேர்ந்தெடுக்காத இடத்துக்கு உங்கள் பணத்தை அனுப்பவும் மாட்டோம்.",
      ],
    },
    hat: {
      title: "Sa yon kado pa janm sèvi pou li",
      lines: [
        "Pa janm pou fè benefis.",
        "Ekriti a di pou nou pa renmen lajan (1 Timote 3:3), kidonk objektif nou se pa fè tèt nou rich. Gen twòp moun ki grangou e ki nan gwo bezwen jodi a pou nou ta sere benefis pou tèt nou.",
        "Objektif nou tou se pa resevwa kado w epi bay li pou yon lòt rezon nan plas ou.",
        "Si plis antre pase sa travay la bezwen, nou sispann resevwa kado, oswa nou peye plis nan moun k ap kontribye yo. Nou pa kenbe rès la, e nou pa voye lajan w yon kote ou pa t chwazi.",
      ],
    },
    npi: {
      title: "उपहार कहिल्यै केमा प्रयोग गरिँदैन",
      lines: [
        "कहिल्यै नाफाको लागि होइन।",
        "धर्मशास्त्र भन्छ, पैसाको लोभी नहोओ (१ तिमोथी ३:३), त्यसैले हाम्रो उद्देश्य आफैँलाई धनी बनाउनु होइन। आज धेरै मानिसहरू भोकै छन् र तिनलाई तुरुन्त सहायता चाहिएको छ, त्यसैले हामी आफ्नै लागि नाफा थुपार्दैनौँ।",
        "तपाईंको उपहार लिएर तपाईंको तर्फबाट अरू कुनै उद्देश्यको लागि दिनु पनि हाम्रो उद्देश्य होइन।",
        "कामलाई चाहिनेभन्दा बढी आयो भने, हामी उपहार लिन बन्द गर्छौँ, वा काममा सहयोग गर्नेहरूमध्ये धेरैलाई तलब दिन्छौँ। बढी भएको हामी राख्दैनौँ, र तपाईंले नछानेको ठाउँमा तपाईंको पैसा पठाउँदैनौँ।",
      ],
    },
    translated_from: {
      urd: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      tgl: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      spa: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      por: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      ind: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      fra: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      jpn: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      vie: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      swh: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      ukr: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      pol: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      ron: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      deu: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      rus: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      hin: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      ben: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      cmn: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      tam: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      hat: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
      npi: {
        title: "What a gift is never used for",
        lines: [
          "Never profit.",
          "Scripture says not to be greedy for money (1 Timothy 3:3), so our purpose is not to make ourselves rich. There are too many people hungry and in urgent need today for us to store up profit for ourselves.",
          "It is also not our purpose to receive your gift and give it away for some other purpose on your behalf.",
          "If more comes in than the work needs, we stop receiving gifts, or we widen who is paid among the people contributing. We do not keep the difference, and we do not send your money somewhere you did not choose.",
        ],
      },
    },
  };
  let section = app_shared_text_reader_language(texts);
  property_set(section, "verses", ["1 Timothy 3:3"]);
  return section;
}
