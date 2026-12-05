import type { Locale } from '@/i18n/config';
import {
  departments,
  boardingSections as boardingSectionsEn,
  clubs as clubsEn,
  dailyRoutine as dailyRoutineEn,
  boardingMatron as boardingMatronEn,
  faithGroups as faithGroupsEn,
  headOfGames as headOfGamesEn,
  newsItems as newsItemsEn,
  sports as sportsEn,
} from '@/data/mock-school-data';
import type {
  BoardingMatronMessage,
  BoardingSection,
  Club,
  DailyRoutineItem,
  Department,
  GamesDepartmentMessage,
  NewsItem,
} from '@/types';

type LocalizedClubFields = {
  name: string;
  description: string;
  category: string;
  meetingDay: string;
  mediaNote?: string;
  patron?: string;
  patronMessage?: string[] | null;
};

type LocalizedBoardingFields = Pick<
  BoardingSection,
  'title' | 'description' | 'highlights'
>;

const sportSw: Record<string, LocalizedClubFields> = {
  volleyball: {
    name: 'Volleyball',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Timu za volleyball za shule zinazoshindana katika mechi za nyumba kwa nyumba na mechi za KSSSA za kaunti ndogo, kaunti, na mkoa.',
    patronMessage: [
      'Volleyball hufundisha ushirikiano, timing, na uvumilivu. Kila alasiri wasichana wetu hufanya mazoezi ya serve, set, na spike kwa nidhamu na furaha.',
      'Ninakaribisha wanafunzi walio tayari kufanya mazoezi kwa bidii, kuwaunga mkono wenzao, na kuiwakilisha Mumbi Girls kwa kiburi katika kila mechi.',
    ],
  },
  netball: {
    name: 'Netball',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Mazoezi ya uwanja wa alasiri, mashindano ya nyumba kwa nyumba, na mashindano ya shule za upili za Kaunti ya Murang\'a.',
  },
  basketball: {
    name: 'Basketball',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Misingi ya uwanja, mazoezi ya fitness, na mechi zilizopangwa kati ya shule.',
  },
  hockey: {
    name: 'Hockey',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Uchezaji wa hockey wa uwanja, michezo ya nafasi, na maandalizi ya mechi za muhula za KSSSA.',
  },
  athletics: {
    name: 'Athletics',
    category: 'Michezo',
    meetingDay: 'Kila siku, 05:30 na 16:00',
    description:
      'Mazoezi ya track and field yanayojumuisha mbio fupi, za kati na ndefu, relay, kuruka, na kutupa.',
  },
  handball: {
    name: 'Handball',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Ufunzaji wa handball ya timu, mechi za darasa kwa darasa, na ushiriki katika mashindano ya KSSSA.',
  },
  football: {
    name: 'Football',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Timu za football za shule zinazojizoeza kwa ligi za nyumba kwa nyumba na michuano ya KSSSA ya Kaunti ya Murang\'a.',
    patronMessage: [
      'Football hujenga stamina, ushirikiano, na ujasiri. Wasichana wetu hufanya mazoezi kila alasiri ili kuiwakilisha Mumbi Girls kwa kiburi uwanjani.',
      'Ninakaribisha kila mwanafunzi aliye tayari kujitolea katika mazoezi, mchezo wa haki, na kuwaunga mkono wenzake.',
    ],
  },
  'table-tennis': {
    name: 'Table Tennis',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Ufunzaji wa table tennis unaojumuisha grip, serve, udhibiti wa rally, na mchezo wa singles na doubles wa burudani hadi wa ushindani.',
    patronMessage: [
      'Table tennis hunoa umakini, footwork, na maamuzi ya haraka. Tunafanya mazoezi kila siku ili kila msichana afurahie mchezo na kukuza kujiamini.',
      'Njoo ukiwa tayari kujifunza misingi, kujipa changamoto katika rallies, na kusherehekea maendeleo pamoja na wenzako.',
    ],
  },
  badminton: {
    name: 'Badminton',
    category: 'Michezo',
    meetingDay: 'Kila siku, 16:00',
    description:
      'Ujuzi wa racket, mazoezi ya doubles na singles, na mchezo wa burudani hadi wa ushindani kwa wanafunzi wa Shule ya Upili.',
    patronMessage: [
      'Badminton hutuzwa nidhamu, wepesi, na sportsmanship. Vipindi vyetu vinachanganya mazoezi ya ujuzi na mechi ili kila mwanafunzi aboreshe kwa kasi yake.',
      'Ninawaalika wasichana wanaopenda michezo ya racket kujiunga nasi baada ya masomo — leteni nguvu, heshima kwa wenzake, na nia ya kufanya mazoezi.',
    ],
  },
};

const headOfGamesSw: GamesDepartmentMessage = {
  role: 'Mkuu wa Michezo na Athletics',
  name: 'Mr. Solomon Kamau',
  message: [
    'Michezo na athletics ni sehemu muhimu ya maisha ya bweni katika Mumbi Girls. Kila alasiri wanafunzi wetu hufanya mazoezi kwa nidhamu, ushirikiano, na heshima kwa kila mmoja uwanjani, shambani, na kwenye track.',
    'Tunashiriki ligi za nyumba kwa nyumba na michuano ya KSSSA ya Kaunti ya Murang\'a ili kila mwanafunzi anayejitolea katika mazoezi aweze kuiwakilisha shule kwa kiburi — na kukua kuwa mwanamke mwenye afya na kujiamini zaidi.',
  ],
};

const clubSw: Record<string, LocalizedClubFields> = {
  'scout-association': {
    name: 'Chama cha Scout',
    category: 'Harakati',
    meetingDay: 'Alhamisi, 16:30',
    description:
      'Mazoezi ya parade, campcraft, ujuzi wa nje, na huduma kwa jamii chini ya programu ya Kenya Scouts Association.',
    patronMessage: [
      'Skauti hukua ujuzi wa nje, nidhamu, na roho ya huduma kupitia mazoezi ya parade, campcraft, na kazi ya jamii chini ya programu ya Kenya Scouts Association.',
      'Ninakaribisha kila mwanafunzi aliye tayari kufanya mazoezi na kikosi chake, kujaribu ujuzi mpya wa nje, na kuwahudumia wengine kwa kiburi.',
    ],
  },
  'st-john': {
    name: 'St. John Ambulance',
    category: 'Harakati',
    meetingDay: 'Alhamisi, 16:30',
    description:
      'Vyeti vya huduma ya kwanza, mazoezi ya majibu ya dharura, na kuhudumu wakati wa michezo na makusanyiko ya shule.',
    patronMessage: [
      'St. John Ambulance huwafunza wasichana wetu huduma ya kwanza na majibu ya dharura, ili waweze kuhudumu kwa umakini wakati wa michezo na makusanyiko ya shule.',
      'Ninakaribisha wanafunzi walio tayari kufanya mazoezi ya ujuzi huu wa kuokoa maisha kwa nidhamu na moyo wa huduma.',
    ],
  },
  'red-cross': {
    name: 'Kenya Red Cross',
    category: 'Harakati',
    meetingDay: 'Alhamisi, 16:30',
    description:
      'Uhamasishaji wa huduma ya kwanza, elimu ya afya kwa wenza, maandalizi ya majanga, na kampeni za ustawi wa eneo.',
    patronMessage: [
      'Kenya Red Cross hujenga uhamasishaji wa huduma ya kwanza, elimu ya afya kwa wenza, na maandalizi ya majanga, na huwapa wasichana wetu nafasi ya kushiriki kampeni za ustawi wa eneo.',
      'Ninakaribisha kila mwanafunzi anayetaka kuwahudumia wanafunzi wenzake na jamii kwa huruma na uwajibikaji.',
    ],
  },
  journalism: {
    name: 'Klabu ya Uandishi wa Habari',
    category: 'Klabu',
    meetingDay: 'Alhamisi, 16:30',
    description:
      'Uandishi wa jarida la muhula, muhtasari wa habari za kusanyiko, mijadala, mazoezi ya uandishi, na upigaji picha wa matukio.',
    patronMessage: [
      'Klabu ya Uandishi wa Habari ndiko wasichana wetu hufanya mazoezi ya kuripoti kwa jarida la muhula na muhtasari wa habari za kusanyiko, pamoja na mijadala, uandishi, na upigaji picha wa matukio.',
      'Ninakaribisha kila mwanafunzi aliye tayari kuandika kwa uwazi, kuongea kwa kujiamini, na kueleza hadithi ya Mumbi Girls kwa uaminifu.',
    ],
  },
  drama: {
    name: 'Drama na Theatre',
    category: 'Klabu',
    meetingDay: 'Alhamisi, 16:30',
    description:
      'Michezo ya jukwaa, spoken word, choral verse, na mazoezi kwa Festivali za Drama na Muziki za Shule na Vyuo vya Kenya.',
    patronMessage: [
      'Drama na theatre huwasaidia wasichana wetu kupata sauti yao kupitia michezo ya jukwaa, spoken word, na choral verse, na kupitia mazoezi kwa Festivali za Drama na Muziki za Shule na Vyuo vya Kenya.',
      'Ninakaribisha wanafunzi walio tayari kufanya mazoezi kwa bidii, kuwaunga mkono wenzao, na kuigiza kwa kujiamini.',
    ],
  },
  wildlife: {
    name: 'Klabu ya Wanyamapori na Mazingira',
    category: 'Klabu',
    meetingDay: 'Alhamisi, 16:30',
    description:
      'Kupanda miti katika shamba la shule, miradi ya uhifadhi wa mazingira, na safari za masomo ya uga.',
    patronMessage: [
      'Klabu ya Wanyamapori na Mazingira hutunza mazingira yetu kupitia kupanda miti katika shamba la shule, miradi ya uhifadhi, na safari za masomo ya uga.',
      'Ninakaribisha kila mwanafunzi aliye tayari kutunza mazingira na kujifunza kutoka kwa asili kwa udadisi na heshima.',
    ],
  },
};

const faithSw: Record<string, LocalizedClubFields> = {
  cu: {
    name: 'Christian Union (CU)',
    category: 'Imani',
    meetingDay: 'Ushirika wa katikati ya wiki; ibada ya Jumapili 8:00 asubuhi hadi 11:30 asubuhi',
    description:
      'Ibada ya Kikristo ya madhehebu mbalimbali, somo la Biblia, mazoezi ya kwaya, na ushirika wa wenza.',
    // Add Swahili paragraphs here once Mr. Kihato supplies the English message:
    // patronMessage: ['aya ya kwanza', 'aya ya pili'],
  },
  ca: {
    name: 'Catholic Association (CA)',
    category: 'Imani',
    meetingDay:
      'Sala za katikati ya wiki kulingana na ratiba yao; Misa ya Jumapili 7:30 asubuhi hadi 10:30 asubuhi',
    description:
      'Ushirika wa wanafunzi Wakatoliki wenye sala ya kila wiki, maandalizi ya liturujia, na shughuli za huduma.',
    // Add Swahili paragraphs here once Mrs. Maina supplies the English message:
    // patronMessage: ['aya ya kwanza', 'aya ya pili'],
  },
  muslim: {
    name: 'Muslim Student Association',
    category: 'Imani',
    patron: 'Hakuna mlinzi kwa sasa',
    meetingDay: 'Hufuata ratiba ya Msikiti wa Mji',
    description:
      'Wanafunzi Waislamu hufuata ratiba ya Msikiti wa Mji, ikiwemo ratiba ya iftar, jambo linaloruhusiwa na shule.',
  },
};

const routineSw: Record<string, string> = {
  '05:00': 'Kuamka na maandalizi ya bweni',
  '05:30': 'Preps za asubuhi na masomo ya kibinafsi',
  '06:30': 'Kiamsha kinywa katika chumba cha kulia',
  '07:00': 'Kusanyiko la asubuhi, ukaguzi, na parade',
  '07:30': 'Masomo ya asubuhi yanaanza (Kipindi cha 1)',
  '10:00': 'Mapumziko mafupi ya chai',
  '10:20': 'Masomo ya katikati ya asubuhi',
  '12:40': 'Mapumziko ya chakula cha mchana',
  '14:00': 'Masomo ya alasiri na majaribio ya maabara',
  '16:00': 'Michezo, vilabu, na shughuli za ziada',
  '17:30': 'Kuosha uso na maandalizi ya chakula cha jioni',
  '18:30': 'Chakula cha jioni',
  '19:00': 'Preps za jioni zilizosimamiwa',
  '21:30': 'Kupiga kura ya bweni na sala za jioni',
  '22:00': 'Kuzima taa',
};

const boardingSw: Record<string, LocalizedBoardingFields> = {
  meals: {
    title: 'Chumba cha Kulia na Chakula',
    description:
      'Chakula hutayarishwa shuleni na kutolewa katika chumba cha kulia cha shule kulingana na menyu ya kila wiki iliyowekwa.',
    highlights: [
      'Kiamsha kinywa, chai ya 10:00, chakula cha mchana chenye joto, na chakula cha jioni hutolewa kila siku',
      'Menyu ya kila wiki ya nafaka, kunde, mboga za msimu, matunda, nyama, na maziwa',
      'Vituo vya maji ya kunywa na ukaguzi wa kawaida wa usafi wa jikoni',
    ],
  },
  uniform: {
    title: 'Sare Rasmi ya Shule',
    description:
      'Wanafunzi huvaa sare rasmi ya Mumbi Girls Senior School wakati wa darasa na shughuli rasmi. Wanafunzi wa Gredi 10 huvaa shati jeupe lenye mikono mifupi na nembo ya shule, skirti yenye mistari, soksi zilizoidhinishwa, suti ya michezo ya kijivu, na sweta ya navy. Orodha kamili hutolewa katika maelekezo ya kujiunga.',
    highlights: [
      'Shati jeupe lenye mikono mifupi na kola, lenye nembo ya Mumbi Girls kwenye mfuko wa kifua',
      'Skirti yenye mikunjo na mistari ya bluu na nyeupe, soksi zenye mistari ya navy au royal blue, na viatu vyeusi vya ngozi vyenye kamba',
      'Suti ya michezo ya kijivu yenye mistari myeupe, sweta ya navy yenye mistari, na vitu vingine vilivyotajwa katika maelekezo ya kujiunga',
    ],
  },
  welfare: {
    title: 'Mabweni, Afya na Usalama',
    description:
      'Wanafunzi wote hukaa katika mabweni yaliyosimamiwa shuleni katika muhula mzima.',
    highlights: [
      'Usalama wa lango wa saa 24 na usimamizi wa house-mistress katika mabweni',
      'Sanatorium ya shule na taratibu za rufaa hospitalini inapohitajika',
      'Ofisi ya Ushauri na Mwongozo na vikundi vya walimu-washauri',
    ],
  },
};

const welcomeSw = {
  principal: [
    'Ni kwa fahari kubwa na ukarimu wa dhati ninawakaribisha kwenye nyumba rasmi ya kidijitali ya Mumbi Girls Senior School. Ikiyoko katika mazingira tulivu ya kujifunza ya Murang\'a Township, eneo la Mumbi, Kaunti ya Murang\'a, taasisi yetu inasimama kama kituo cha ukali wa kielimu, uadilifu wa kimaadili, na uwezeshaji kamili wa mtoto wa kike.',
    'Kwa miongo mingi, Mumbi Girls imelea wanawake vijana kuwa viongozi wenye kujiamini, nidhamu, na maono wanaofuzu katika mitihani ya kitaifa, uwekaji wa vyuo vikuu, na nyanja mbalimbali za jamii. Leo, tunapokumbatia mfumo wa Elimu ya Uwezo wa Shule ya Upili, tunaandaa wanafunzi wetu si tu kufaulu mitihani, bali kugundua na kuendeleza uwezo wao wa kipekee katika njia zetu za STEM, Sayansi za Jamii, na Sanaa na Sayansi ya Michezo.',
    'Katika Mumbi Girls Senior School, tunaamini kwamba elimu ya kweli inasawazisha akili kali na tabia thabiti. Pamoja na ufundishaji wa darasani kutoka kwa walimu wetu waliojitolea, tunaweka mkazo mkubwa katika lishe ya kiroho, ubora wa shughuli za ziada, uongozi, na uwajibikaji wa kibinafsi. Kila mwanafunzi anayeingia milangoni mwetu husimamiwa kufikiri kwa makini, kuhudumu bila ubinafsi, na kuongoza kwa ujasiri.',
    'Iwe wewe ni mzazi anayetarajia, mwanafunzi wa sasa, alumna mwenye fahari, au mshirika wa elimu, ninakualika uchunguze programu zetu, ufuatilie mafanikio yetu, na uunganishe na jamii yetu hai ya shule kupitia langisho hili. Pamoja, tuendelee kuunda wanawake wenye dhamana watakaobadilisha taifa letu na dunia.',
  ],
  dean: [
    'Karibu Ofisi ya Kielimu ya Mumbi Girls Senior School. Kama Mkuu wa Masomo, ni fursa kufanya kazi pamoja na timu ya walimu waliojitolea na wanafunzi wenye motisha ya juu wanaoendelea kusukuma mipaka ya mafanikio ya kielimu.',
    'Falsafa yetu ya kielimu imejengwa juu ya maandalizi makali, ushauri wa kibinafsi, na urekebishaji laini kwa mtaala wa Elimu ya Uwezo wa Shule ya Upili. Iwe mwanafunzi anafuata STEM, Sayansi za Jamii, au Sanaa na Sayansi ya Michezo, idara zetu zinahakikisha anapata uzoefu wa maabara wa vitendo, ratiba za marudio zilizopangwa, na ufuatiliaji wa karibu wa kielimu kutoka Gredi 10 hadi mitihani ya kitaifa.',
    'Zaidi ya ufundishaji wa darasani, tunakuza utamaduni wa udadisi wa kiakili, tabia za kujifunza kwa nidhamu, na ushirikiano wa wenza. Kupitia langisho letu la kujifunza kidijitali, wanafunzi na wazazi wanaweza kupata kwa urahisi kazi za likizo, kalenda za kielimu za muhula, na nyenzo za marudio ili kujifunza kuendelee shuleni na nyumbani.',
    'Tunabakia kujitolea kumwongoza kila msichana kufikia uwezo wake wa juu zaidi wa kielimu na kupata nafasi za ushindani katika vyuo vikuu na taasisi za juu zinazoongoza nchini Kenya na kwingineko.',
  ],
};

const welcomeEn = {
  principal: [
    'It is with immense pride and warm hospitality that I welcome you to the official digital home of Mumbi Girls Senior School. Located in the serene learning environment of Murang\u2019a Township, Mumbi area, Murang\u2019a County, our institution stands as a center of academic rigor, moral integrity, and holistic girl-child empowerment.',
    'For decades, Mumbi Girls has nurtured young women into confident, disciplined, and visionary leaders who excel across national examinations, university placements, and diverse spheres of society. Today, as we embrace the Competency-Based Education Senior School framework, we are equipping our learners not just to pass exams, but to discover and master their unique potential across our STEM, Social Sciences, and Arts and Sports Science pathways.',
    'At Mumbi Girls Senior School, we believe that true education balances sharp intellect with strong character. Alongside dedicated classroom instruction from our committed teaching staff, we place deep emphasis on spiritual nourishment, co-curricular excellence, leadership, and personal responsibility. Every learner who walks through our gates is mentored to think critically, serve selflessly, and lead with courage.',
    'Whether you are a prospective parent, a current learner, a proud alumna, or an education partner, I invite you to explore our programs, track our achievements, and connect with our vibrant school community through this portal. Together, let us continue shaping women of substance who will transform our nation and the world.',
  ],
  dean: [
    'Welcome to the Academic Office of Mumbi Girls Senior School. As Dean of Studies, it is a privilege to work alongside a dedicated team of educators and highly motivated learners who consistently push the boundaries of academic achievement.',
    'Our academic philosophy is anchored in rigorous preparation, individualized mentorship, and seamless adaptation to the Competency-Based Education Senior School curriculum. Whether a learner is pursuing STEM, Social Sciences, or Arts and Sports Science, our departments ensure she receives hands-on laboratory exposure, structured revision schedules, and close academic tracking from Grade 10 through to national examinations.',
    'Beyond classroom instruction, we foster a culture of intellectual curiosity, disciplined study habits, and peer collaboration. Through our digital learning portal, learners and parents can easily access holiday assignments, termly academic calendars, and revision materials to keep learning uninterrupted both in school and at home.',
    'We remain committed to guiding every girl toward realizing her highest academic potential and securing competitive placements in premier universities and tertiary institutions across Kenya and beyond.',
  ],
};

function localizeClub(
  locale: Locale,
  base: Club,
  map: Record<string, LocalizedClubFields>
): Club {
  if (locale !== 'sw') return base;
  const localized = map[base.id];
  if (!localized) return base;
  return {
    ...base,
    name: localized.name,
    description: localized.description,
    category: localized.category as Club['category'],
    meetingDay: localized.meetingDay,
    mediaNote: localized.mediaNote ?? base.mediaNote,
    videoSrc: base.videoSrc,
    imageSrc: base.imageSrc,
    gallerySrcs: base.gallerySrcs,
    patron: localized.patron ?? base.patron,
    patronMessage: localized.patronMessage ?? base.patronMessage,
  };
}

export function getSport(locale: Locale, id: string): Club {
  const base = sportsEn.find((sport) => sport.id === id);
  if (!base) {
    throw new Error(`Unknown sport id: ${id}`);
  }
  return localizeClub(locale, base, sportSw);
}

export function getSports(locale: Locale): Club[] {
  return sportsEn.map((sport) => getSport(locale, sport.id));
}

export function getHeadOfGames(locale: Locale): GamesDepartmentMessage {
  return locale === 'sw' ? headOfGamesSw : headOfGamesEn;
}

export function getClub(locale: Locale, id: string): Club {
  const base = clubsEn.find((club) => club.id === id);
  if (!base) {
    throw new Error(`Unknown club id: ${id}`);
  }
  return localizeClub(locale, base, clubSw);
}

export function getClubs(locale: Locale): Club[] {
  return clubsEn.map((club) => getClub(locale, club.id));
}

export function getFaithGroup(locale: Locale, id: string): Club {
  const base = faithGroupsEn.find((group) => group.id === id);
  if (!base) {
    throw new Error(`Unknown faith group id: ${id}`);
  }
  return localizeClub(locale, base, faithSw);
}

export function getFaithGroups(locale: Locale): Club[] {
  return faithGroupsEn.map((group) => getFaithGroup(locale, group.id));
}

export function getRoutineItem(
  locale: Locale,
  time: string
): DailyRoutineItem {
  const base = dailyRoutineEn.find((item) => item.time === time);
  if (!base) {
    throw new Error(`Unknown routine time: ${time}`);
  }
  if (locale !== 'sw') return base;
  return { time, activity: routineSw[time] ?? base.activity };
}

export function getDailyRoutine(locale: Locale): DailyRoutineItem[] {
  return dailyRoutineEn.map((item) => getRoutineItem(locale, item.time));
}

export function getBoardingSection(
  locale: Locale,
  id: string
): BoardingSection {
  const base = boardingSectionsEn.find((section) => section.id === id);
  if (!base) {
    throw new Error(`Unknown boarding section id: ${id}`);
  }
  if (locale !== 'sw') return base;
  const localized = boardingSw[id];
  if (!localized) return base;
  return { ...base, ...localized };
}

export function getBoardingSections(locale: Locale): BoardingSection[] {
  return boardingSectionsEn.map((section) =>
    getBoardingSection(locale, section.id)
  );
}

export function getWelcomeParagraphs(
  locale: Locale,
  who: 'principal' | 'dean'
): string[] {
  return locale === 'sw' ? welcomeSw[who] : welcomeEn[who];
}

type LocalizedNewsFields = Pick<NewsItem, 'title' | 'excerpt' | 'body'>;

const newsSw: Record<string, LocalizedNewsFields> = {
  'december-2026-holiday-assignments': {
    title: 'Kazi za Likizo za Desemba 2026',
    excerpt:
      'Wanafunzi wamepewa kazi zao za likizo ya Desemba 2026 kama karatasi zilizochapishwa. Wanafunzi wa ICT wanaofundishwa na Bw. Charagu wanaweza pia kupata kazi zao mtandaoni kupitia Zeraki.',
    body: [
      'Wanafunzi wamepewa kazi za likizo ya Desemba 2026 kama karatasi zilizochapishwa.',
      'Pia, wanafunzi wa ICT wanaofundishwa na Bw. Charagu wanaweza kupata kazi zao za likizo mtandaoni kupitia Zeraki.',
    ],
  },
  'moe-2027-academic-calendar': {
    title: 'Kalenda ya Shule ya 2027 imetolewa na Wizara ya Elimu',
    excerpt:
      'Wizara ya Elimu imetoa kalenda ya kitaaluma ya 2027 kwa Shule za Upili na Secondary (waraka REF: MOE.HQS/3/13/3/VOL III, 19 Oktoba 2026).',
    body: [
      'Wizara ya Elimu, Idara ya Serikali ya Elimu ya Msingi, ilitoa waraka REF: MOE.HQS/3/13/3/VOL III tarehe 19 Oktoba 2026, uliosainiwa na Katibu Mkuu John L. Ololtuaa, CBS.',
      'Tarehe za Shule za Upili na Secondary zimeorodheshwa hapa chini. Hizi ni tarehe za kitaifa za muhula. Saa za kuripoti, ada, na maelekezo ya bweni hutolewa kando na ofisi ya shule yanapochapishwa.',
    ],
  },
};

export function getNewsItems(locale: Locale): NewsItem[] {
  if (locale !== 'sw') return newsItemsEn;
  return newsItemsEn.map((item) => {
    const localized = newsSw[item.slug];
    if (!localized) return item;
    return { ...item, ...localized };
  });
}

export function getNewsItem(
  locale: Locale,
  slug: string
): NewsItem | undefined {
  return getNewsItems(locale).find((item) => item.slug === slug);
}

const boardingMatronSw: Pick<BoardingMatronMessage, 'role' | 'heading' | 'message'> = {
  role: 'Matron wa Bweni',
  heading: 'Karibu kwenye bweni',
  message: [
    'Wazazi wapendwa na wanafunzi wapya wa bweni, karibuni Mumbi Girls Senior School. Kuondoka nyumbani ni hatua kubwa, na tunataka kila msichana ajisikie salama, ametulia, na anajaliwa hapa.',
    'Mabweni yetu yanasimamiwa, na unaweza kila wakati kuleta wasiwasi wako, mkubwa au mdogo, kwa timu ya bweni. Tunamwomba kila mwanafunzi wa bweni kuweka eneo lake nadhifu, kufuata ratiba, na kuwajali marafiki zake.',
    'Wazazi, asanteni kwa kutuamini kuwatunza binti zenu. Tunatazamia kukutana nanyi.',
  ],
};

export function getBoardingMatron(locale: Locale): BoardingMatronMessage {
  if (locale !== 'sw') return boardingMatronEn;
  return { ...boardingMatronEn, ...boardingMatronSw };
}

type DepartmentCopy = Pick<Department, "name" | "description" | "subjects">;

const departmentsSw: Record<string, DepartmentCopy> = {
  mathematics: {
    name: "Hisabati",
    description:
      "Mafunzo ya hisabati ya msingi na ya kuchagua yanayosaidia STEM, Biashara na madarasa ya mitihani ya kitaifa.",
    subjects: ["Hisabati", "Hisabati ya Ziada", "Takwimu"],
  },
  sciences: {
    name: "Sayansi",
    description:
      "Masomo ya nadharia na vipindi vya vitendo vilivyoratibiwa katika maabara ya Fizikia, Kemia, Biolojia na Sayansi ya Kompyuta.",
    subjects: ["Fizikia", "Kemia", "Biolojia", "Sayansi ya Kompyuta"],
  },
  languages: {
    name: "Lugha",
    description:
      "Ufundishaji wa lugha, utunzi na fasihi ya vitabu teule katika Kiingereza, Kiswahili na Kifaransa.",
    subjects: ["Kiingereza", "Kiswahili", "Literature", "Fasihi", "Kifaransa"],
  },
  humanities: {
    name: "Masomo ya Kijamii",
    description:
      "Mafunzo ya Historia na Serikali, Jiografia, Elimu ya Dini na Biashara.",
    subjects: ["Historia na Serikali", "Jiografia", "CRE", "IRE", "Biashara"],
  },
  technical: {
    name: "Ufundi na Masomo ya Vitendo",
    description:
      "Madarasa ya vitendo na miradi katika Kilimo, Sayansi ya Nyumbani, Sanaa na Ubunifu, Muziki na Masomo ya Kompyuta.",
    subjects: [
      "Kilimo",
      "Sayansi ya Nyumbani",
      "Sanaa na Ubunifu",
      "Muziki",
      "Masomo ya Kompyuta",
    ],
  },
};

/** Departments with locale-specific name, description and subjects (HOD names unchanged). */
export function getDepartments(locale: Locale): Department[] {
  if (locale !== "sw") return departments;
  return departments.map((d) => ({ ...d, ...(departmentsSw[d.id] ?? {}) }));
}
