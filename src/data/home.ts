import type { Locale } from '../i18n';

/**
 * Homepage copy. Icelandic is taken from the live site (November 2026).
 * ENGLISH IS A DRAFT TRANSLATION: replace with approved copy.
 */
/** Where a homepage link goes: a page of this site (with an optional #anchor), a project, or the report's own site. */
export type HomeLink = { page: 'solutions' | 'about'; hash?: string } | { project: string } | { report: true };

interface HomeContent {
  /** `lines`: first line serif, second sans. `primary` goes to Lausnir, `secondary` to the support section there. */
  hero: { lines: string[]; lede: string; primary: string; secondary: string };
  /** The four things Almannarómur does, one card each, worded by what the visitor needs. */
  areasHeading: string;
  areas: {
    audience: string;
    title: string;
    text: string;
    cta: string;
    link: HomeLink;
    /** `status` marks something not yet available ("Í þróun"). An item without a link is plain text. */
    items: { label: string; note?: string; status?: string; link?: HomeLink }[];
  }[];
  /** Results, all visible at once. `figure` is set large, `text` explains it. */
  proofHeading: string;
  proof: { figure: string; text: string }[];
  report: { eyebrow: string; title: string; text: string; cta: string };
  featuredHeading: string;
  /** Project slugs shown on the homepage, with homepage-specific text. `chip` is the badge on the card. */
  featured: { slug: string; title: string; text: string; chip: string }[];
  /** Timeline and FAQ are shown on Um okkur. */
  timelineHeading: string;
  /** One entry per milestone. `image` is a file name in src/assets/images/timeline/. */
  timeline: { year: string; text: string; image?: string }[];
  newsHeading: string;
  newsletterHeading: string;
  faqHeading: string;
  faq: { question: string; answer: string[]; list?: string[]; after?: string[] }[];
}

export const home: Record<Locale, HomeContent> = {
  is: {
    hero: {
      lines: ['Við tryggjum að', 'tæknin tali íslensku'],
      lede: 'Almannarómur er miðstöð gervigreindar og máltækni á Íslandi. Við byggjum upp opna innviði fyrir íslensku, styðjum fyrirtæki og stofnanir við að nýta gervigreind og vinnum með alþjóðlegum tæknifyrirtækjum að betri íslensku í lausnum þeirra.',
      primary: 'Skoða lausnir og gögn',
      secondary: 'Fá stuðning',
    },
    areasHeading: 'Það sem við gerum',
    areas: [
      {
        audience: 'Fyrir þróunaraðila og rannsakendur',
        title: 'Opnir innviðir',
        text: 'Gagnasöfn, hugbúnaður, líkön og mælipróf fyrir íslensku, öllum opin.',
        cta: 'Skoða lausnir og gögn',
        link: { page: 'solutions' },
        items: [
          { label: 'Gagnasöfn', note: 'Risamálheild, BÍN, talgögn' },
          { label: 'Hugbúnaður og líkön', note: 'Talgreining, talgerving, vélþýðingar, málrýni' },
          { label: 'Mælipróf', note: 'IceEval fyrir mállíkön' },
        ],
      },
      {
        audience: 'Fyrir fyrirtæki og stofnanir',
        title: 'Stuðningur við fyrirtæki og stofnanir',
        text: 'Ráðgjöf, reikniafl og styrkir til að innleiða gervigreind og máltækni.',
        cta: 'Fá stuðning',
        link: { page: 'solutions', hash: 'studningur' },
        items: [
          { label: 'Ráðgjöf og þroskamat', note: 'Kveikja', link: { project: 'kveikja' } },
          { label: 'Reikniafl og sérfræðiþekking', note: 'Glóð', link: { project: 'glod' } },
          { label: 'Styrkir', note: 'Skerfur', link: { project: 'skerfur' } },
        ],
      },
      {
        audience: 'Fyrir tæknifyrirtæki og samstarfsaðila',
        title: 'Íslenska í alþjóðlegri tækni',
        text: 'Við vinnum með stærstu tæknifyrirtækjum heims og leiðum alþjóðlegt samstarf um tungumál í gervigreind.',
        cta: 'Skoða samstarfið',
        link: { project: 'islenska' },
        items: [
          { label: 'Íslenska í erlendum lausnum', note: 'OpenAI, Microsoft, Apple', link: { project: 'islenska' } },
          { label: 'UNESCO', note: 'Fjölbreytni tungumála í gervigreind', link: { project: 'unesco' } },
          { label: 'New Nordics AI', note: 'Norræn gervigreindarmiðstöð', link: { project: 'new-nordics' } },
        ],
      },
      {
        audience: 'Fyrir almenning, fjölmiðla og stjórnvöld',
        title: 'Staða íslensku og gervigreindar',
        text: 'Skýrslur, mælingar og fræðsla um hvar við stöndum.',
        cta: 'Lesa skýrsluna',
        link: { report: true },
        items: [
          { label: 'Staða gervigreindar á Íslandi', note: 'Skýrsla Almannaróms', link: { report: true } },
          { label: 'Stigatafla', note: 'Íslenskugeta gervigreindarlíkana', status: 'Í þróun' },
          { label: 'Málvöllur', note: 'Berðu saman svör tveggja líkana', status: 'Í þróun' },
        ],
      },
    ],
    proofHeading: 'Árangur',
    proof: [
      { figure: '2024', text: 'ChatGPT kemur út á íslensku, svar við ákalli Almannaróms og fleiri.' },
      { figure: '2025', text: 'Microsoft Copilot kemur út á íslensku.' },
      { figure: '1 ma.kr.+', text: 'í Evrópustyrkjum sem efla stafræna nýsköpun á Íslandi.' },
      { figure: '12 verkefni', text: 'styrkt um samtals 60 m.kr. úr Skerfi árið 2025.' },
    ],
    report: {
      eyebrow: 'Ný útgáfa',
      title: 'Staða gervigreindar á Íslandi',
      text: 'Gögn, þróun og sjónarmið um tækni sem er þegar farin að móta íslenskt samfélag. Nýjasta efni fer yfir umhverfisáhrif gervigreindar, yfirvofandi reglugerðir (AI act) og margt fleira.',
      cta: 'Skoða nánar',
    },
    featuredHeading: 'Núna',
    featured: [
      // The live site's card since 16 November 2026; it leads to Íslenska í erlendum lausnum.
      {
        slug: 'islenska',
        title: 'Skorum á Apple',
        text: 'Almannarómur og Íslandsstofa í samstarfi við menningar-nýsköpunar og háskólaráðuneyti skora á Apple að innleiða íslensku í allar sínar lausnir. Það er nánast eins auðvelt og að ýta á takka. Skrifaðu undir og taktu þátt í átakinu.',
        chip: 'Skrifaðu undir',
      },
      {
        slug: 'thin-islenska',
        title: 'Þín íslenska er málið',
        text: 'Átak með Árnastofnun þar sem orðaforða úr íslensku atvinnulífi er safnað, svo tæknin læri að tala um íslenskan veruleika. Taktu þátt með þínu fyrirtæki eða stofnun.',
        chip: 'Taktu þátt',
      },
    ],
    timelineHeading: 'Tímalína',
    timeline: [
      { year: '2014', text: 'Almannarómur stofnaður með það markmið að tryggja íslensku í tækni.', image: 't1.png' },
      { year: '2019', text: 'Máltækniáætlun 1 fer í framkvæmd og skilar að því loknu opnum innviðum fyrir talgreiningu, talgervingu, vélþýðingar, málrýni og málföng.' },
      { year: '2022', text: 'Samtal virkjað við Open AI og fleiri tæknifyrirtæki um mikilvægi íslensku í tæknilausnum.', image: 't2.png' },
      { year: '2024', text: 'Máltækniáætlun 2 hefst þar sem byggt er áfram á tækniinnviðum og áframhaldandi gagnaöflun, og prófunum á íslenskugetu mállíkana.', image: 't3.png' },
      { year: '2024', text: 'ChatGPT 4 kom út á íslensku - svar við ákalli Almannaróms og fleiri.' },
      { year: '2025', text: 'Microsoft Co-pilot kemur út á íslensku - svar við ákalli Almannaróms og fleiri.' },
      { year: '2025', text: 'UNESCO samstarf leitt af Almannarómi.', image: 't4.png' },
      { year: '2025', text: 'Almannarómur tryggir yfir milljarð króna samtals í Evrópustyrkjum sem efla stafræna nýsköpun á Íslandi.', image: 't5.png' },
      { year: '2025', text: 'Almannarómur meðstofnandi og leiðandi afl í samnorrænni gervigreindarmiðstöð New Nordics AI.' },
      { year: '2026', text: 'Almannarómur stækkar; 6 nýir starfsmenn.', image: 't6.png' },
      { year: '2026', text: 'Almannarómur gefur út fyrstu útgáfu af skýrslunni „Staða gervigreindar á Íslandi“.' },
    ],
    newsHeading: 'Á döfinni',
    newsletterHeading: 'Viltu vita meira um okkur?',
    faqHeading: 'Algengar spurningar',
    // The old site showed another wording of three of these answers on phones and tablets.
    // This is its desktop wording, which the English translation follows.
    faq: [
      {
        question: 'Hvað er Almannarómur?',
        answer: [
          'Almannarómur er miðstöð gervigreindar og máltækni, stofnuð 2014. Almannarómur, sem er óháð sjálfseignastofnun, er fjármögnuð af fjárlögum og með styrkjum tengdum Evrópuverkefnum. Miðstöðin ber m.a. ábyrgð á að framkvæma máltækniáætlun en kemur einnig að uppbyggingu gervigreindarinnviða, nýsköpun og stuðning við atvinnulífið við innleiðingu og hagnýtingu gervigreindar.',
        ],
      },
      {
        question: 'Af hverju gervigreind?',
        answer: [
          'Almannarómur var stofnaður árið 2014 í því augnamiði að tryggja að máltæknilausnir verði smíðaðar fyrir íslensku. Með tilkomu stórra mállíkana, sem byggja á máltækni, t.d. í formi Chat GTP, Claude eða Gemini þá hafa gervigreindarverkefni Almannaróms aukist til muna. Til að mæta stóraukinni þörf samfélagsins fyrir gervigreindarstuðning og uppbyggingu innviða hefur Almannarómur útvíkkað hlutverk sitt og sinnir nú báðum málaflokkum.',
        ],
      },
      {
        question: 'Fyrir hvern er Almannarómur?',
        answer: [
          'Almannarómur er fyrir samfélagið í heild sinni, en miðstöðin leggur megináherslu á stuðning við innviðauppbyggingu og framþróun í nýsköpun á sviði máltækni og gervigreindar. Sérstakur hagaðili eru fatlaðir sem er einn mikilvægasti notendahópur máltæknilausna en einnig vinnur Almannarómur þétt með háskólunum, nýsköpunarsamfélaginu og atvinnulífinu.',
        ],
      },
      {
        question: 'Hvað eru máltæknilausnir?',
        answer: [
          'Máltæknilausnir eru stafrænar lausnir sem vinna með mannlegt mál. Þær byggja á máltækni (language technology / natural language processing, NLP) og eru notaðar til að skilja, greina, þýða, mynda eða vinna úr texta og máli.',
          'Týpur máltæknilausna:',
        ],
        list: [
          'Þýðingarvélar – sjálfvirk þýðing á milli tungumála (t.d. Google Translate, DeepL)',
          'Talgervlar (speech synthesis / TTS) – breyta texta í tal',
          'Talgreinar (speech recognition / ASR) – breyta tali í texta',
          'Spjallbottar og stór tungumálalíkön – t.d. ChatGPT, Claude',
          'Leitarvélar – skilja fyrirspurnir á náttúrulegu máli',
          'Málprófar og rithjálp – stafsetningar- og málfræðiprófar',
          'Textagreining – t.d. tilfinningagreining, flokkun texta, upplýsingavinnsla',
          'Samantektarkerfi – draga saman langan texta',
          'Stafrænar ritarar/hjálparforrit – sérstaklega þróaðar fyrir minni tungumál eins og íslensku',
        ],
        after: [
          'Í íslenska samhenginu er þetta sérstaklega viðeigandi vegna þess að íslenska er lítið tungumál og þarfnast sérstakar máltæknilausnir til að verða ekki útundan í þróun gervigreindar og stafrænnar tækni.',
        ],
      },
    ],
  },

  // The hero headline, the four areas, the results and the "Now" cards were rewritten in December 2026
  // and are a DRAFT in both languages. The rest of the English is as described below.
  // English: the professional translation (is-to-en, November 2026), word for word, except that
  // "Artificial Intelligence" now comes before "Language Technology" in the description (Almannarómur's wish).
  en: {
    hero: {
      lines: ['Making sure technology', 'speaks Icelandic'],
      lede: "Almannarómur is Iceland's Center for Artificial Intelligence and Language Technology. We make sure Icelandic works in the technology people use every day, and help Iceland put AI to work on its own terms. We are an independent non-profit foundation.",
      primary: 'Explore tools and data',
      secondary: 'Get support',
    },
    areasHeading: 'What we do',
    areas: [
      {
        audience: 'For developers and researchers',
        title: 'Open infrastructure',
        text: 'Datasets, software, models and benchmarks for Icelandic, open to everyone.',
        cta: 'Explore tools and data',
        link: { page: 'solutions' },
        items: [
          { label: 'Datasets', note: 'Gigaword Corpus, BÍN, speech data' },
          { label: 'Software and models', note: 'Speech recognition, speech synthesis, translation, proofing' },
          { label: 'Benchmarks', note: 'IceEval for language models' },
        ],
      },
      {
        audience: 'For businesses and public bodies',
        title: 'Support for businesses and institutions',
        text: 'Advice, computing power and grants for putting AI and language technology to work.',
        cta: 'Get support',
        link: { page: 'solutions', hash: 'studningur' },
        items: [
          { label: 'Advice and maturity assessment', note: 'Kveikja', link: { project: 'kveikja' } },
          { label: 'Computing power and expertise', note: 'Glóð', link: { project: 'glod' } },
          { label: 'Grants', note: 'Skerfur', link: { project: 'skerfur' } },
        ],
      },
      {
        audience: 'For technology companies and partners',
        title: 'Icelandic in global technology',
        text: "We work with the world's largest technology companies and lead international cooperation on languages in AI.",
        cta: 'See the partnerships',
        link: { project: 'islenska' },
        items: [
          { label: 'Icelandic in global products', note: 'OpenAI, Microsoft, Apple', link: { project: 'islenska' } },
          { label: 'UNESCO', note: 'Language diversity in AI', link: { project: 'unesco' } },
          { label: 'New Nordics AI', note: 'The Nordic AI center', link: { project: 'new-nordics' } },
        ],
      },
      {
        audience: 'For the public, media and policymakers',
        title: 'The state of Icelandic and AI',
        text: 'Reports, measurements and education on where we stand.',
        cta: 'Read the report',
        link: { report: true },
        items: [
          { label: 'The State of AI in Iceland', note: "Almannarómur's report", link: { report: true } },
          { label: 'Leaderboard', note: 'How well AI models handle Icelandic', status: 'In development' },
          { label: 'Arena', note: 'Compare the answers of two models', status: 'In development' },
        ],
      },
    ],
    proofHeading: 'Results',
    proof: [
      { figure: '2024', text: 'ChatGPT launches with Icelandic support, in response to calls from Almannarómur and others.' },
      { figure: '2025', text: 'Microsoft Copilot launches in Icelandic.' },
      { figure: 'ISK 1bn+', text: 'in European grants to support digital innovation in Iceland.' },
      { figure: '12 projects', text: 'funded with ISK 60 million in total from Skerfur in 2025.' },
    ],
    report: {
      eyebrow: 'Latest edition',
      title: 'The State of AI in Iceland',
      text: 'Data, trends, and perspectives on a technology that is already shaping Icelandic society. The latest edition covers the environmental impact of AI, upcoming regulation (the EU AI Act), and a new Gallup survey on which AI tools people in Iceland use.',
      cta: 'Learn more',
    },
    featuredHeading: 'Now',
    featured: [
      // As on the Icelandic homepage: the appeal to Apple, which leads to Icelandic in Global Technology.
      {
        slug: 'islenska',
        title: 'We call on Apple',
        text: 'Almannarómur and Business Iceland, in collaboration with the Ministry of Culture, Innovation and Higher Education, call on Apple to bring Icelandic into all its products. It is almost as easy as pressing a button. Sign and join the campaign.',
        chip: 'Sign the appeal',
      },
      {
        slug: 'thin-islenska',
        title: 'Your Icelandic Matters',
        text: 'A joint initiative with the Árni Magnússon Institute that collects vocabulary from Icelandic workplaces, so that technology learns to talk about life in Iceland. Take part with your company or institution.',
        chip: 'Take part',
      },
    ],
    timelineHeading: 'Timeline',
    timeline: [
      { year: '2014', text: 'Almannarómur is founded to secure a place for Icelandic in technology.', image: 't1.png' },
      { year: '2019', text: 'The first Language Technology Programme begins, building open infrastructure for speech recognition, speech synthesis, machine translation, spelling and grammar checking, and language resources.' },
      { year: '2022', text: 'Almannarómur opens talks with OpenAI and other technology companies about the importance of Icelandic in their products.', image: 't2.png' },
      { year: '2024', text: 'The second Language Technology Programme begins, building on existing infrastructure through continued data collection and testing how well language models handle Icelandic.', image: 't3.png' },
      { year: '2024', text: 'ChatGPT launches with Icelandic support, in response to calls from Almannarómur and others.' },
      { year: '2025', text: 'Microsoft Copilot launches in Icelandic, in response to calls from Almannarómur and others.' },
      { year: '2025', text: 'Almannarómur leads a collaboration with UNESCO.', image: 't4.png' },
      { year: '2025', text: 'Almannarómur secures more than ISK 1 billion in European grants to support digital innovation in Iceland.', image: 't5.png' },
      { year: '2025', text: 'Almannarómur co-founds New Nordics AI, a joint Nordic AI center, and takes a leading role in its work.' },
      { year: '2026', text: 'Almannarómur grows its team with six new employees.', image: 't6.png' },
      { year: '2026', text: 'Almannarómur publishes the first edition of its report, The State of AI in Iceland.' },
    ],
    newsHeading: 'Upcoming',
    newsletterHeading: 'Want to hear more from us?',
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        question: 'What is Almannarómur?',
        answer: [
          "Almannarómur is Iceland's Center for Artificial Intelligence and Language Technology, founded in 2014. It is an independent non-profit foundation, funded through the national budget and by grants linked to European projects. Among other responsibilities, the center runs the national Language Technology Programme. It also helps build AI infrastructure, supports innovation, and helps businesses adopt AI and put it to practical use.",
        ],
      },
      {
        question: 'Why AI?',
        answer: [
          'We were founded in 2014 to ensure language technology solutions are built for Icelandic. Large language models such as ChatGPT, Claude, and Gemini are built on language technology, and since they arrived, our AI work has grown considerably. Society now needs far more AI support and infrastructure, so we have broadened our role and now work across both fields.',
        ],
      },
      {
        question: 'Who is Almannarómur for?',
        answer: [
          'We serve Icelandic society as a whole. Our main focus is supporting infrastructure development and innovation in language technology and AI. People with disabilities are a key stakeholder group, as they are among the most important users of language technology. We also work closely with universities, the innovation community, and the business sector.',
        ],
      },
      {
        question: 'What are language technology solutions?',
        answer: [
          'Language technology solutions are digital tools that work with human language. They are built on language technology, also known as natural language processing (NLP), and are used to understand, analyze, translate, generate, or process text and speech.',
          'Types of language technology solutions:',
        ],
        list: [
          'Machine translation: automatic translation between languages (for example, Google Translate and DeepL)',
          'Speech synthesis (text-to-speech, TTS): converts text into speech',
          'Speech recognition (automatic speech recognition, ASR): converts speech into text',
          'Chatbots and large language models: for example, ChatGPT and Claude',
          'Search engines: understand queries written in everyday language',
          'Spelling and grammar checkers: tools that help people write accurately',
          'Text analysis: for example, sentiment analysis, text classification, and information extraction',
          'Summarization tools: condense long texts',
          'Digital assistants and support apps: especially those developed for smaller languages such as Icelandic',
        ],
        after: [
          'This matters especially in Iceland. Icelandic is a small language, and it needs dedicated language technology so that it is not left behind as AI and digital technology develop.',
        ],
      },
    ],
  },
};
