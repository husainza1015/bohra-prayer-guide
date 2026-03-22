export interface Step {
  title: string;
  instruction: string;
  arabic?: string;
  audioSrc?: string;
  audioType?: string;
}

export interface Night {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  icon: string;
  category: "ramzan" | "eid" | "zilhaj" | "rajab" | "shabaan";
  steps: Step[];
}

export const CATEGORIES = [
  { id: "ramzan", label: "Ramzan", icon: "🌙" },
  { id: "eid", label: "Eid ul Fitr", icon: "🎉" },
  { id: "zilhaj", label: "Zilhaj & Eid ul Adha", icon: "🕋" },
  { id: "rajab", label: "Rajab", icon: "⭐" },
  { id: "shabaan", label: "Shabaan", icon: "🌟" },
] as const;

export const nights: Night[] = [
  // ========== RAMZAN ==========
  {
    slug: "16th-ramzan",
    title: "16th Ramzan",
    subtitle: "1st Vassek",
    date: "16 Ramzan 1447H",
    icon: "🌙",
    category: "ramzan",
    steps: [
      {
        title: "Gusul",
        instruction: "Perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito haza tahuri le gusle Lailatis sabae Ashar min shere Ramzanil Moazzam Bismillahe Allaho akber.",
      },
      {
        title: "24 Rakaat Vassek",
        instruction: "Pray 24 rakaat Vassek with the following niyyat:",
        arabic:
          "Usalli salaata hazehil Lailatil mubarakatis Sharifate Lailatis Sabae Ashar min shere Ramzanil Moazzam arbavu va ishrina rakaatan Lillahe Azzavajal Ada an mustakbelal Qa\u2019batil harame Allaho Akber.",
      },
      {
        title: "Sajda & Dua",
        instruction:
          "After Vassek, do sajda and listen to the following dua. After this, do dua for yourself and everyone else.",
        audioSrc: "/audio/16th-sajda.mp4",
        audioType: "audio/mp4",
      },
    ],
  },
  {
    slug: "18th-ramzan",
    title: "18th Ramzan",
    subtitle: "2nd Vassek",
    date: "18 Ramzan 1447H",
    icon: "🌙",
    category: "ramzan",
    steps: [
      {
        title: "Gusul",
        instruction: "Perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito haza tahuri le gusle Lailatil Taasa e Ashar min shere Ramzanil Moazzam Bismillahe Allaho akber.",
      },
      {
        title: "24 Rakaat Vassek",
        instruction: "Pray 24 rakaat Vassek with the following niyyat:",
        arabic:
          "Usalli salaata hazehil Lailatil mubarakatis Sharifate Lailatil Taasa e Ashar min shere Ramzanil Moazzam arbavu va ishrina rakaatin Lillahe Azzavajal Ada an mustakbelal Qa\u2019batil harame Allaho Akber.",
      },
      {
        title: "Sajda & Dua",
        instruction:
          "After Vassek, do sajda and listen to the following dua. After this, do dua for yourself and everyone else.",
        audioSrc: "/audio/18th-sajda.mp4",
        audioType: "audio/mp4",
      },
    ],
  },
  {
    slug: "20th-ramzan",
    title: "20th Ramzan",
    subtitle: "3rd Vassek",
    date: "20 Ramzan 1447H",
    icon: "🌙",
    category: "ramzan",
    steps: [
      {
        title: "Gusul",
        instruction: "Perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito haza tahuri le guslil Lailate Hadiye val Ishrin min shere Ramzanul Moazzam Bismillahe Allaho Akber.",
      },
      {
        title: "24 Rakaat Vassek",
        instruction: "Pray 24 rakaat Vassek with the following niyyat:",
        arabic:
          "Usalli salaata hazehil Lailatil mubarakatis Sharifate Lailate Hadiye val Ishrin min shere Ramzanil Moazzam arbavu va ishrina rakaatin Lillahe Azzavajal Ada an mustakbelal Qa\u2019batil harame Allaho Akber.",
      },
      {
        title: "Sajda & Dua",
        instruction:
          "After Vassek, do sajda and listen to the following dua. After this, do dua for yourself and everyone else.",
        audioSrc: "/audio/20th-sajda.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Marsiya",
        instruction: "Recite Marsiya of Maula Ali A.S.",
        audioSrc: "/audio/20th-marsiya.mp4",
        audioType: "audio/mp4",
      },
    ],
  },
  {
    slug: "laylatul-qadr",
    title: "Laylatul Qadr",
    subtitle: "Night of Power",
    date: "22 Ramzan 1447H",
    icon: "✨",
    category: "ramzan",
    steps: [
      {
        title: "Gusul",
        instruction: "Perform Gusul with the following niyyat:",
        arabic:
          "Allahumma Inni Navaito Haza Tahuri Le Guslil Lailatil Qadr min Shere Ramazanil Moazzam Bismillahe Allaho Akber.",
      },
      {
        title: "Kun Faya Kun \u2014 4 Rakaat Namaz",
        instruction: "Pray 4 rakaat Kun Faya Kun namaz. Follow the audio for guidance.",
        audioSrc: "/audio/qadr-1-kun-faya-kun.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "First 12 Rakaat Vassek",
        instruction: "Pray the first 12 rakaat of Laylatul Qadr Vassek.",
        audioSrc: "/audio/qadr-2-first-12.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Next 12 Rakaat Vassek",
        instruction: "Pray the next 12 rakaat of Laylatul Qadr Vassek.",
        audioSrc: "/audio/qadr-3-next-12.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "20 Rakaat Vassek",
        instruction: "Pray 20 rakaat Vassek.",
        audioSrc: "/audio/qadr-4-20-rakaat.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Baviso",
        instruction: "Recite Baviso.",
        audioSrc: "/audio/qadr-5-baviso.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Nisfil Lail Namaz",
        instruction: "Pray Nisfil Lail namaz.",
        audioSrc: "/audio/qadr-6-nisfil-lail.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Vasila & Dua",
        instruction:
          "After Nisfil Lail, take Vasila of Ma Fatematuz Zehra and do dua.",
        audioSrc: "/audio/qadr-7-vasila-dua.mp4",
        audioType: "audio/mp4",
      },
    ],
  },
  {
    slug: "akhri-jumeraat",
    title: "Akhri Jumeraat",
    subtitle: "Wadaa e Shere Ramzan",
    date: "Last Thursday of Ramzan",
    icon: "🤲",
    category: "ramzan",
    steps: [
      {
        title: "Nabi na Naam & 2 Rakaat Vassek",
        instruction:
          "After Isha namaz, pray Nabi na Naam and two rakaat Vassek. Follow the audio.",
        audioSrc: "/audio/wada-1-vassek.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "100x Tasbi",
        instruction:
          "After Vassek, recite the tasbi 100 times as guided in the audio.",
        audioSrc: "/audio/wada-2-tasbi.ogg",
        audioType: "audio/ogg",
      },
      {
        title: "Dua",
        instruction:
          "Recite the dua and pray that the barakkat of this night\u2019s ibaadat may cause your namaz and roza to be accepted.",
        audioSrc: "/audio/wada-3-dua.ogg",
        audioType: "audio/ogg",
      },
    ],
  },
  {
    slug: "akhri-jumma",
    title: "Akhri Jumma",
    subtitle: "Last Friday of Ramzan",
    date: "Last Friday of Ramzan",
    icon: "🕌",
    category: "ramzan",
    steps: [
      {
        title: "Nabi na Naam & 2 Rakaat Vassek",
        instruction:
          "After Zohar namaz, pray Nabi na Naam and two rakaat Vassek (same as Akhri Jumeraat). Follow the audio.",
        audioSrc: "/audio/wada-1-vassek.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "100x Tasbi",
        instruction:
          "After Vassek, recite the tasbi 100 times as guided in the audio.",
        audioSrc: "/audio/wada-2-tasbi.ogg",
        audioType: "audio/ogg",
      },
      {
        title: "Dua",
        instruction:
          "Recite the dua and pray that the barakkat of this night\u2019s ibaadat may cause your namaz and roza to be accepted.",
        audioSrc: "/audio/wada-3-dua.ogg",
        audioType: "audio/ogg",
      },
    ],
  },
  {
    slug: "eid-ul-fitr-raat",
    title: "Eid ul Fitr Raat",
    subtitle: "Night of Eid",
    date: "30 Ramzan 1447H",
    icon: "🎉",
    category: "ramzan",
    steps: [
      {
        title: "Gusul",
        instruction: "Perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito haza tahuri le gusle Lailate Eid ul Fitre Bismillahe Allaho Akber.",
      },
      {
        title: "Takbira",
        instruction:
          "From Maghrib faraz time on Eid Raat until Asar namaz on Eid day, recite the following Takbira:",
        arabic:
          "Allaho Akber Allaho Akber\nLa Ilaha Illaho Allaho Akber\nAllaho Akber Valillahil Hamd\nAllaho Akber Ala Ma Hadana",
      },
      {
        title: "24 Rakaat Vassek",
        instruction:
          "After Isha namaz, pray 24 rakaat Vassek with the following niyyat:",
        arabic:
          "Usalli Salata Hazehil Lailtil Mubarakatish Sharifate Lailate Eid il Fitre Arbav Va Ishrina Rakaatan Lillahe Azzavajal Aa\u2019da an Mustakbilal Qa\u2019batil Harame Allaho Akber",
      },
      {
        title: "10 Rakaat Tatavva",
        instruction:
          "After Vassek, pray 10 rakaat Tatavva. In each rakaat, recite Alhamdo once and Qulhovallah once.",
      },
      {
        title: "Sajda & Dua",
        instruction:
          "After completing all prayers, perform Sajda and listen to the dua.",
        audioSrc: "/audio/eid-sajda-dua.mp4",
        audioType: "audio/mp4",
      },
    ],
  },

  // ========== EID UL FITR ==========
  {
    slug: "eid-ul-fitr-din",
    title: "Eid ul Fitr",
    subtitle: "Day of Eid",
    date: "1 Shawwal 1447H",
    icon: "🎉",
    category: "eid",
    steps: [
      {
        title: "Gusul",
        instruction: "In the morning, perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito haza tahuri le gusle yaume Eidil Fitre Bismillahe Allaho Akber.",
      },
      {
        title: "Takbira",
        instruction:
          "Continue reciting the Takbira (started from Eid Raat) until Asar namaz:",
        arabic:
          "Allaho Akber Allaho Akber\nLa Ilaha Illaho Allaho Akber\nAllaho Akber Valillahil Hamd\nAllaho Akber Ala Ma Hadana",
      },
      {
        title: "Eid no Khutbo",
        instruction:
          "After morning namaz, pray the Eid Khutba. Follow the audio.",
        audioSrc: "/audio/eid-fitr-khutbo.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Khutba ni Dua",
        instruction: "Listen to the dua after the Khutba.",
        audioSrc: "/audio/eid-fitr-khutba-dua.mp4",
        audioType: "audio/mp4",
      },
    ],
  },

  // ========== ZILHAJ ==========
  {
    slug: "arafa-din",
    title: "Yaum e Arafa",
    subtitle: "9th Zilhaj",
    date: "9 Zilhaj 1447H",
    icon: "🕋",
    category: "zilhaj",
    steps: [
      {
        title: "Takbira (from Fajar)",
        instruction:
          "From Fajar namaz of 9th Zilhaj, recite the following Takbira after every namaz. Continue until Zohar of 13th Zilhaj.",
        arabic:
          "Allaho Akber Allaho Akber\nLa ilaha illallaho Allaho Akber\nAllaho Akber valillahil Hamd\nAllaho Akber ala maa Hadaana\nVallaho Akber ala maa Razakana Mim Bahimatil An\u2019aam.",
        audioSrc: "/audio/adha-takbeera.ogg",
        audioType: "audio/ogg",
      },
      {
        title: "Gusul before Zohar",
        instruction: "Before Zohar namaz, perform Gusul:",
        arabic:
          "Allahumma inni navaito haza tahuri le gusle yaume Arafa Bismillahe Allaho Akber.",
      },
      {
        title: "Zohar & Asar Namaz",
        instruction:
          "Pray Zohar and Asar regular namaz. After every faraz, recite the Takbira. Make dua for yourself and everyone else.",
      },
    ],
  },
  {
    slug: "eid-ul-adha-raat",
    title: "Eid ul Adha Raat",
    subtitle: "Night of Eid ul Adha",
    date: "9 Zilhaj 1447H (Night)",
    icon: "🕋",
    category: "zilhaj",
    steps: [
      {
        title: "Gusul",
        instruction: "Perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito haza tahuri le gusle Lailate Eid il Azha Bismillahe Allaho Akber.",
      },
      {
        title: "24 Rakaat Vassek",
        instruction:
          "After Magrib Isha namaz, pray 24 rakaat Vassek with the following niyyat:",
        arabic:
          "Usalli salata haazail Lailatil mubarakatis sharifate lailate Eid il Azha arbau va ishrina rakaatan lillahe azzavajal aa\u2019da an mustakbilal Qa\u2019batil harame Allaho Akber.",
      },
      {
        title: "Sajda & Dua",
        instruction: "After Vassek, do sajda and pray the following dua.",
        audioSrc: "/audio/adha-sajda.mp4",
        audioType: "audio/mp4",
      },
    ],
  },
  {
    slug: "eid-ul-adha-din",
    title: "Eid ul Adha",
    subtitle: "Day of Eid ul Adha",
    date: "10 Zilhaj 1447H",
    icon: "🕋",
    category: "zilhaj",
    steps: [
      {
        title: "Gusul",
        instruction: "In the morning, perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito hazaa tahuri le gusle yaume Eid il Azha Bismillahe Allaho Akber.",
      },
      {
        title: "Eid ul Adha no Khutbo",
        instruction:
          "After full Fajar namaz, pray the Khutba. Follow the audio.",
        audioSrc: "/audio/adha-khutbo.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Khutba ni Dua",
        instruction: "Listen to the dua after the Khutba.",
        audioSrc: "/audio/adha-khutba-dua.mp4",
        audioType: "audio/mp4",
      },
      {
        title: "Continue Takbira",
        instruction:
          "Continue reciting the Takbira after every namaz until Zohar of 13th Zilhaj.",
        arabic:
          "Allaho Akber Allaho Akber\nLa ilaha illallaho Allaho Akber\nAllaho Akber valillahil Hamd\nAllaho Akber ala maa Hadaana\nVallaho Akber ala maa Razakana Mim Bahimatil An\u2019aam.",
        audioSrc: "/audio/adha-takbeera.ogg",
        audioType: "audio/ogg",
      },
    ],
  },

  // ========== RAJAB ==========
  {
    slug: "milad-maula-ali",
    title: "Milad un Maula Ali A.S.",
    subtitle: "Salatuz Zawaal — Rajab",
    date: "13 Rajab 1447H",
    icon: "⭐",
    category: "rajab",
    steps: [
      {
        title: "Gusul",
        instruction: "In the morning, perform Gusul with the following niyyat:",
        arabic:
          "Allahumma inni navaito hazaa tahuri le gusliz zawaale min Shere Rajabil Asab Bismillahe Allaho Akber.",
      },
      {
        title: "8 Rakaat Vassek (Salatuz Zawaal)",
        instruction:
          "After Zohar Azan, pray 8 rakaat Vassek. Pray ascending surats till Ara\u2019aital lazi.",
        arabic:
          "Usalli sallataz zawwale samaana rakatin lillahe Azzavajal Aada\u2019 an mustakbilal Qa\u2019batil Harame Allaho Akber.",
      },
      {
        title: "Zohar Faraz",
        instruction: "After the 8 rakaat, pray Zohar faraz as normal.",
      },
      {
        title: "2 Rakaat Istifta",
        instruction:
          "Pray 2 rakaat of Istifta:\n\u2022 1st rakaat: Al Hamd + Qul Hovallah\n\u2022 2nd rakaat: Al Hamd + Qul Ua Auyohal Kaferun",
        arabic:
          "Usalli salaatal Istiftahe rakaataine lillahe azzavajal Aada\u2019an mustakbilala Qa\u2019batil Harame Allaho Akber.",
      },
      {
        title: "Tasbi",
        instruction:
          "After namaz, recite:\n\u2022 100 times Alhamd surat\n\u2022 100 times Qul Hovallah surat\n\nThen make duas for yourself and all your near and dear ones.",
      },
      {
        title: "Asar Namaz",
        instruction: "Then pray sunnat and faraz of Asar.",
      },
    ],
  },

  // ========== SHABAAN ==========
  {
    slug: "shabe-baaraat",
    title: "Shabe Baaraat",
    subtitle: "Laylat un Nisf — 15th Shabaan",
    date: "15 Shabaan 1447H",
    icon: "🌟",
    category: "shabaan",
    steps: [
      {
        title: "Gusul",
        instruction: "Before Maghrib namaz, perform Gusul:",
        arabic:
          "Allaahumma inni nawayto haaza tahoori le ghusle Laylat in Nisfe min Shahre Sha\u2019baan il Kareem Bismillaahe Allaaho Akbar.",
      },
      {
        title: "14 Rakaat Vassek",
        instruction:
          "After Isha namaz, pray 14 rakaat Vassek with the following niyyat:",
        arabic:
          "Usalli Salaata haazehil Laylatil Mubaarakatis Sharifate Laylat in Nisfe min Shahre Sha\u2019baan il Kareem Arba\u2019a \u2019Asharata rak\u2019atan lillaahe azza wajalla adaa\u2019an mustaqbelal Ka\u2019batil Haraame Allaaho Akbar.",
      },
      {
        title: "Surats in Each Rakaat",
        instruction:
          "In each rakaat, recite the following:\n\u2022 Al Hamdo: 14 times\n\u2022 Qul Howallaaho Ahad: 14 times\n\u2022 Qul A\u2019oozo be Rabbil Falaq: 14 times\n\u2022 Qul A\u2019oozo be Rabbin Naase: 14 times\n\u2022 Aayat ul Kursi: 1 time",
      },
      {
        title: "Dua e Kumayl",
        instruction:
          "After namaz, recite Dua e Kumayl (the dua of Maulana Ali Ameer ul Mumineen A.S.). Take waseela of Maulana Ali A.S. and make dua.\n\nThis night is also Laylat e Tahweelul Qibla \u2014 when the Qibla was changed from Bayt ul Muqaddas to Ka\u2019batullaah.",
      },
      {
        title: "Fazeelat",
        instruction:
          "The sawaab of this night\u2019s ibaadat equals 20 Hajj. May Allah Ta\u2019aala grant all Mumineen the ma\u2019arefat of this blessed night. Aameen.",
      },
    ],
  },
];

export function getNightBySlug(slug: string): Night | undefined {
  return nights.find((n) => n.slug === slug);
}

export function getNightsByCategory(category: Night["category"]): Night[] {
  return nights.filter((n) => n.category === category);
}
