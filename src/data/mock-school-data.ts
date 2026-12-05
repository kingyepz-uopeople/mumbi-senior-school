// ============================================================
// Mumbi Girls Senior School - Public School Data
// Serves public-site content before Supabase is connected.
// All dates strictly follow DD/MM/YYYY.
// ============================================================

import {
  SchoolInfo,
  QuickStat,
  NewsItem,
  Principal,
  BOMChairperson,
  GovernanceRole,
  Department,
  Club,
  GamesDepartmentMessage,
  BoardingMatronMessage,
  DailyRoutineItem,
  BoardingSection,
  DownloadItem,
  Tender,
  GalleryAlbum,
  CBCPathway,
} from '@/types';
import { MOE_2027_CALENDAR } from '@/data/academic-calendar';
import {
  formatCPlusShare,
  kcse2024,
  kcse2025,
  kcse2026Target,
  kcseReports,
} from '@/data/kcse';

// ── School Profile ──────────────────────────────────────────
const campusTownship = "Murang'a Township";

export const schoolInfo: SchoolInfo = {
  name: 'Mumbi Girls Senior School',
  motto: 'Determined to Excel',
  mission:
    'To provide a holistic, inclusive, and quality education that empowers girls to become competent, ethical, and transformative leaders in a dynamic global society.',
  vision:
    'A centre of excellence nurturing empowered girls who are innovative, morally upright, and globally competitive.',
  coreValues: [
    {
      id: 'hardwork',
      title: 'Hardwork',
      description: 'Put consistent effort into learning and see tasks through.',
    },
    {
      id: 'honesty',
      title: 'Honesty',
      description: 'Tell the truth and take pride in doing our own work.',
    },
    {
      id: 'accountability',
      title: 'Accountability',
      description: 'Take responsibility for our decisions, actions, and commitments.',
    },
    {
      id: 'respect',
      title: 'Respect',
      description: 'Treat everyone with dignity and listen to different views.',
    },
    {
      id: 'professionalism',
      title: 'Professionalism',
      description: 'Carry out our duties with care, competence, and courtesy.',
    },
    {
      id: 'teamwork',
      title: 'Teamwork',
      description: 'Share responsibilities and support one another in reaching common goals.',
    },
    {
      id: 'effectiveness',
      title: 'Effectiveness',
      description: 'Set clear goals and check that our work achieves them.',
    },
    {
      id: 'creativity',
      title: 'Creativity',
      description: 'Explore new ideas and find practical ways to solve problems.',
    },
    {
      id: 'peace',
      title: 'Peace',
      description: 'Resolve disagreements calmly and make school a welcoming place.',
    },
    {
      id: 'time-conscientiousness',
      title: 'Time conscientiousness',
      description: 'Arrive on time, meet deadlines, and respect everyone’s time.',
    },
    {
      id: 'transparency',
      title: 'Transparency',
      description: 'Communicate openly and explain how decisions are made.',
    },
    {
      id: 'customer-focus',
      title: 'Customer focus',
      description: 'Listen to learners, families, and visitors and respond to their needs.',
    },
  ],
  knecCode: '10204102',
  moeReg: 'F2030609',
  postalAddress: "P.O. Box 115 - 10200, Murang'a",
  locationShort: campusTownship,
  physicalLocation: `${campusTownship}, Mumbi area, near Mjini Primary School`,
  mapsUrl: 'https://maps.app.goo.gl/7SSJtUB44ymCsicA7',
  mapsEmbedUrl:
    'https://www.google.com/maps?output=embed&q=-0.7272997%2C37.1577828&z=16',
  officeHours: 'Monday – Friday: 08:00 – 17:00 | Weekends: Closed',
  officeHoursShort: 'Mon–Fri: 08:00 – 17:00',
  email: 'mumbigirls1968@gmail.com',
  phone: '+254711461192',
  founded: 1968,
  foundedOn: '09/11/1968',
  founder: 'Hon. Dr. J. G. Kiano, E.G.H., D.Ph., M.P.',
  category: "C2 Public Girls' Boarding Senior School",
  domain: 'mumbiseniorschool.sc.ke',
};

// ── About page profile ──────────────────────────────────────
// Proper names, years and figures only. Narrative copy lives in the dictionaries.
// KCSE means and the current-year target are read from src/data/kcse.ts.
const ABOUT_KCSE_RESULT_YEARS = [2023, 2024, 2025] as const;

function formatAboutKcseMean(points: number): string {
  return points.toFixed(2);
}

export const aboutKcseMeans = [
  ...ABOUT_KCSE_RESULT_YEARS.map((year) => {
    const report = kcseReports.find((entry) => entry.year === year);
    if (!report) {
      throw new Error(`Missing KCSE report for ${year}`);
    }
    return {
      year,
      meanLabel: formatAboutKcseMean(report.meanPoints),
      barValue: report.meanPoints,
      kind: 'result' as const,
    };
  }),
  {
    year: kcse2026Target.year,
    meanLabel: kcse2026Target.schoolMean,
    barValue: Number.parseFloat(kcse2026Target.schoolMean),
    kind: 'target' as const,
  },
];

/** KCSE school-mean scale used to size the About page performance bars. */
export const ABOUT_KCSE_MEAN_SCALE = 12;

export const aboutProfile = {
  established: schoolInfo.founded,
  campusAcres: 12,
  population: '1,200+',
  extraCountyYear: 2015,
  pathwayCount: 3,
  kiharuC2Peers: ['Weithaga Boys', 'Kianderi Girls', 'Kirogo Boys'] as const,
  namesake: 'Jane Mumbi Kiano',
  namesakeRelation: 'Dr. Julius Gikonyo Kiano',
  alumniHighlight: 'Hon. Millicent Omanga',
} as const;

// ── Quick Facts ─────────────────────────────────────────────
export const quickStats: QuickStat[] = [
  {
    label: 'Established',
    value: String(schoolInfo.founded),
    detail: `Foundation stone · ${schoolInfo.foundedOn}`,
  },
  {
    label: 'Student Enrolment',
    value: '1,200+',
    detail: "Public girls' boarding",
  },
  {
    label: `${kcse2025.year} KCSE Mean`,
    value: String(kcse2025.meanPoints),
    detail: `Overall grade ${kcse2025.meanGrade}`,
  },
  {
    label: 'Senior School Pathways',
    value: '3',
    detail: 'Grades 10 – 12 (CBC)',
  },
];

// ── CBC Senior School Pathways ──────────────────────────────
export const cbcPathways: CBCPathway[] = [
  {
    id: 'stem',
    name: 'STEM',
    summary:
      'Science, technology, engineering, and mathematics tracks for Grades 10–12, taught across the Mathematics, Sciences, and Technical & Applied departments.',
    tracks: [
      {
        id: 'pure-sciences',
        name: 'Pure Sciences',
        description:
          'Classroom and laboratory study in Mathematics, Physics, Chemistry, Biology, and Computer Science.',
        subjects: [
          'Mathematics',
          'Physics',
          'Chemistry',
          'Biology',
          'Computer Science',
        ],
        careers: [
          'Medicine',
          'Engineering',
          'Research Science',
          'Pharmacy',
          'Data Science',
        ],
      },
      {
        id: 'applied-sciences',
        name: 'Applied Sciences',
        description:
          'Applied scientific study in agriculture, home science, health, environmental management, and food technology.',
        subjects: [
          'Agriculture',
          'Home Science',
          'Health Sciences',
          'Environmental Science',
          'Food Technology',
        ],
        careers: [
          'Agricultural Science',
          'Nutrition',
          'Environmental Management',
          'Public Health',
          'Food Science',
        ],
      },
      {
        id: 'technical-engineering',
        name: 'Technical & Engineering',
        description:
          'Practical coursework in computing, technical drawing, applied physics, and design.',
        subjects: [
          'Computer Science',
          'Mathematics',
          'Technical Drawing',
          'Physics',
          'Innovation & Design',
        ],
        careers: [
          'Software Engineering',
          'Civil Engineering',
          'Architecture',
          'IT Management',
          'Mechatronics',
        ],
      },
    ],
  },
  {
    id: 'social-sciences',
    name: 'Social Sciences',
    summary:
      'Humanities, business, and language tracks preparing Grade 10–12 learners for degrees in law, economics, commerce, education, and media.',
    tracks: [
      {
        id: 'humanities',
        name: 'Humanities',
        description:
          'Study of Kenyan and world history, physical and human geography, religious education, and civic life.',
        subjects: [
          'History & Government',
          'Geography',
          'CRE / IRE',
          'Life Skills',
          'Social Studies',
        ],
        careers: [
          'Law',
          'Diplomacy',
          'Public Administration',
          'Social Work',
          'Journalism',
        ],
      },
      {
        id: 'business-studies',
        name: 'Business Studies',
        description:
          'Coursework in commerce, accounting, economics, and enterprise management.',
        subjects: [
          'Business Studies',
          'Economics',
          'Commerce',
          'Accounting',
          'Entrepreneurship',
        ],
        careers: [
          'Finance',
          'Banking',
          'Business Management',
          'Marketing',
          'Accounting',
        ],
      },
      {
        id: 'languages-literature',
        name: 'Languages & Literature',
        description:
          'Written and spoken proficiency in English, Kiswahili, and foreign languages alongside set-book literary study.',
        subjects: [
          'English Language',
          'Kiswahili',
          'Literature in English',
          'Fasihi ya Kiswahili',
          'French / German',
        ],
        careers: [
          'Translation',
          'Publishing',
          'Media & Communication',
          'Teaching',
          'Creative Writing',
        ],
      },
    ],
  },
  {
    id: 'arts-sports',
    name: 'Arts & Sports Science',
    summary:
      'Structured coursework in performing arts, visual design, and physical education for learners pursuing creative and sports science qualifications.',
    tracks: [
      {
        id: 'performing-arts',
        name: 'Performing Arts',
        description:
          'Practical and theoretical training in choral and instrumental music, drama, dance, and film studies.',
        subjects: ['Music', 'Drama', 'Dance', 'Film Studies', 'Theatre Arts'],
        careers: [
          'Performing Arts',
          'Film Production',
          'Music Production',
          'Broadcasting',
          'Event Management',
        ],
      },
      {
        id: 'visual-arts',
        name: 'Visual Arts',
        description:
          'Studio work in drawing, painting, textile design, graphic design, photography, and digital media.',
        subjects: [
          'Art & Design',
          'Photography',
          'Graphic Design',
          'Textile Design',
          'Digital Media',
        ],
        careers: [
          'Graphic Design',
          'Fashion Design',
          'Architecture',
          'Photography',
          'UI/UX Design',
        ],
      },
      {
        id: 'sports-science',
        name: 'Sports Science',
        description:
          'Physical education, human fitness, nutrition, coaching principles, and sports administration.',
        subjects: [
          'Physical Education',
          'Sports Science',
          'Health & Fitness',
          'Nutrition',
          'Sports Management',
        ],
        careers: [
          'Sports Science',
          'Physiotherapy',
          'Coaching',
          'Sports Administration',
          'Recreation Management',
        ],
      },
    ],
  },
];

// ── News & Circulars ────────────────────────────────────────
export const newsItems: NewsItem[] = [
  {
    id: 8,
    title: 'December 2026 Holiday Assignments',
    date: '26/11/2026',
    category: 'Download',
    excerpt:
      'Students have been given their December 2026 holiday assignments as printed handouts. ICT students taught by Mr. Charagu can also access their assignments online via Zeraki.',
    body: [
      'Students have been given their holiday assignments for the December 2026 holiday as printed handouts.',
      'In addition, ICT students taught by Mr. Charagu can also access their holiday assignments online via Zeraki.',
    ],
    slug: 'december-2026-holiday-assignments',
  },
  {
    id: 7,
    title: MOE_2027_CALENDAR.newsTitle,
    date: MOE_2027_CALENDAR.publishedOn,
    category: 'Circular',
    excerpt:
      'The Ministry of Education has released the 2027 academic calendar for Senior and Secondary Schools (circular REF: MOE.HQS/3/13/3/VOL III, 19 October 2026).',
    body: [
      `The Ministry of Education, State Department for Basic Education, issued circular ${MOE_2027_CALENDAR.ref} on 19 October 2026, signed by Principal Secretary ${MOE_2027_CALENDAR.signedBy}.`,
      'The Senior & Secondary School dates are listed below. These are national term dates. School reporting hours, fees, and boarding instructions are issued separately by the school office when published.',
    ],
    slug: MOE_2027_CALENDAR.slug,
  },
  {
    id: 3,
    title: '2024 KCSE Results Release',
    date: '20/03/2025',
    category: 'Event',
    excerpt: `The school mean was ${kcse2024.meanPoints} (${kcse2024.meanGrade}). ${kcse2024.cPlusOrHigher} of ${kcse2024.candidateCount} candidates (${formatCPlusShare(kcse2024)}) earned C+ or higher.`,
    body: [
      'The percentage reflects the grades awarded in the 2024 examinations, not university enrolment.',
      'Select KCSE 2024 on the Academics page to see the full grade distribution, results by stream, and ranked top performers.',
      'To collect official result slips, contact the school office.',
    ],
    slug: '2024-kcse-results',
  },
  {
    id: 4,
    title: 'Term 1 Opening Circular 2025 (Archived)',
    date: '02/01/2025',
    category: 'Circular',
    excerpt:
      'Archived school notice from January 2025. Use the Ministry of Education 2027 Academic Calendar for current national term dates.',
    body: [
      'This notice is archived and is not current. It should not be used to plan reporting, fees, or boarding for 2026 or 2027.',
      'For current national Senior and Secondary School term dates, read the Ministry of Education 2027 Academic Calendar.',
    ],
    slug: 'term-1-opening-circular-2025',
  },
  {
    id: 6,
    title: 'Grade 10 Admission & Joining Instructions 2025',
    date: '10/12/2024',
    category: 'Download',
    excerpt:
      'Archived notice for the 2025 intake. See the Grade 10 admissions guide for the upcoming intake.',
    body: [
      'This archived notice is not current and should not be used to plan reporting, purchase uniforms, or pay fees.',
      'For the upcoming intake, check your placement and joining instructions through the Ministry of Education placement portal and confirm school-specific details with the administration office.',
    ],
    slug: 'admission-joining-instructions-2025',
  },
  {
    id: 2,
    title: 'December Holiday Assignment Package',
    date: '01/11/2024',
    category: 'Download',
    excerpt:
      'Departmental holiday revision papers for Grades 10–12 and Forms 3–4 across Mathematics, Sciences, Languages, and Humanities.',
    body: [
      'Subject departments have uploaded December holiday assignment booklets covering Mathematics, Sciences, Languages, and Humanities.',
      'Every student is expected to download and complete the papers for her class. Subject teachers collect and mark the booklets during the first week of term.',
      'Use the class-level and subject filters on the Downloads page to find the files for each grade or form.',
    ],
    slug: 'december-holiday-assignment-2024',
  },
  {
    id: 1,
    title: 'Term 3 Mid-Term Newsletter 2024',
    date: '15/09/2024',
    category: 'Newsletter',
    excerpt:
      'Term 3 report covering syllabus coverage, internal assessments, Prayer Day, inter-house games, and closing dates.',
    body: [
      'The Term 3 Mid-Term Newsletter reports on syllabus progress, internal examination dates, and laboratory and library preparations for Senior School classes.',
      'It also covers Prayer Day, inter-house sports fixtures, Scout Association and St. John Ambulance activities, and key calendar dates for the close of term.',
      'Parents and guardians can download the full PDF copy from the Downloads page.',
    ],
    slug: 'term-3-mid-term-newsletter-2024',
  },
  {
    id: 5,
    title: 'STEM Fair 2024 Regional Champions',
    date: '25/08/2024',
    category: 'Event',
    excerpt:
      "Student project entries from the Sciences, Mathematics, and Technical & Applied departments at the 2024 Murang'a County STEM Innovation Fair.",
    body: [
      "Students from the Sciences, Mathematics, and Technical & Applied departments represented Mumbi Girls Senior School at the 2024 Murang'a County STEM Innovation Fair.",
      'Entries covered agriculture, environmental conservation, applied chemistry, and computing, prepared during afternoon laboratory and club sessions.',
      'Details of our STEM tracks are listed on the Academics page.',
    ],
    slug: 'stem-fair-2024-champions',
  },
];

// ── Principals Timeline ─────────────────────────────────────
export const principals: Principal[] = [
  { id: 1, name: 'Mrs. Mary Wambui Kamau', period: '1968 – 1972' },
  { id: 2, name: 'Mrs. Hannah Njeri Mwangi', period: '1973 – 1985' },
  { id: 3, name: 'Mrs. Grace Wanjiku Kariuki', period: '1986 – 1998' },
  { id: 4, name: 'Mrs. Margaret Nyambura Gitau', period: '1999 – 2010' },
  { id: 5, name: "Mrs. Agnes Muthoni Ndung'u", period: '2011 – 2020' },
  {
    id: 6,
    name: 'Mrs. Florence Wahito Thumbi',
    period: 'January 2025 – Present',
    isCurrent: true,
  },
];

// ── BOM Chairpersons Timeline ───────────────────────────────
export const bomChairpersons: BOMChairperson[] = [
  { id: 1, name: 'Mr. Joseph Kamau Ndirangu', period: '1968 – 1975' },
  { id: 2, name: 'Mr. Peter Mwangi Gitonga', period: '1976 – 1990' },
  { id: 3, name: 'Mrs. Dorothy Wanjiru Njoroge', period: '1991 – 2005' },
  { id: 4, name: 'Dr. Samuel Kariuki Maina', period: '2006 – 2018' },
  {
    id: 5,
    name: 'Hon. Patrick Njoroge Waithaka',
    period: '2019 – Present',
    isCurrent: true,
  },
];

// ── Deputies & Student Council Governance ───────────────────
export const governanceRoles: GovernanceRole[] = [
  {
    id: 'deputy-academics',
    role: 'Office of the Deputy Principal',
    title: 'Academics & Curriculum',
    description:
      'Oversees Senior School pathway teaching, departmental coordination, internal examinations, and KNEC registration.',
    responsibilities: [
      'Timetabling and syllabus supervision across all five departments',
      'CBC Grade 10–12 pathway placement and subject advisory',
      'Continuous assessment records and KCSE examination readiness',
    ],
  },
  {
    id: 'deputy-admin',
    role: 'Office of the Deputy Principal',
    title: 'Administration & Student Welfare',
    description:
      'Manages day-to-day school operations, boarding houses, student conduct, sanatorium coordination, and grounds maintenance.',
    responsibilities: [
      'Dormitory supervision, dining hall standards, and gate security',
      'Student discipline, guidance and counselling, and pastoral care',
      'Co-curricular calendar and official parent visiting days',
    ],
  },
  {
    id: 'student-council',
    role: 'Student Council',
    title: 'Elected Student Governance',
    description:
      'Elected annually by students and led by the School President and Deputy President to represent classes and boarding houses.',
    responsibilities: [
      'Academics, Library, and Prep Time Secretaries',
      'Boarding, Dining Hall, Health, and Environment Captains',
      'Games, Clubs, and Chaplaincy Representatives',
    ],
  },
];

// ── Departments ─────────────────────────────────────────────
export const departments: Department[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    hod: 'Mr. Kibugi',
    description:
      'Core and elective mathematics instruction supporting STEM, Business Studies, and national examination classes.',
    subjects: ['Mathematics', 'Additional Mathematics', 'Statistics'],
    icon: 'Calculator',
  },
  {
    id: 'sciences',
    name: 'Sciences',
    hod: 'Mrs. Maina',
    description:
      'Theory and scheduled practical lessons in Physics, Chemistry, Biology, and Computer Science laboratories.',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Computer Science'],
    icon: 'FlaskConical',
  },
  {
    id: 'languages',
    name: 'Languages',
    hod: "Mr. Wang'ombe",
    description:
      'Language, composition, and set-book literature teaching in English, Kiswahili, and French.',
    subjects: ['English', 'Kiswahili', 'Literature', 'Fasihi', 'French'],
    icon: 'Languages',
  },
  {
    id: 'humanities',
    name: 'Humanities',
    hod: 'Mr. Maina P',
    description:
      'Instruction in History and Government, Geography, Religious Education, and Business Studies.',
    subjects: [
      'History & Government',
      'Geography',
      'CRE',
      'IRE',
      'Business Studies',
    ],
    icon: 'Globe',
  },
  {
    id: 'technical',
    name: 'Technical & Applied',
    hod: 'Mr. Kuria',
    description:
      'Practical and project-based classes in Agriculture, Home Science, Art and Design, Music, and Computer Studies.',
    subjects: [
      'Agriculture',
      'Home Science',
      'Art & Design',
      'Music',
      'Computer Studies',
    ],
    icon: 'Wrench',
  },
];

// ── Clubs & Activities ──────────────────────────────────────
export const clubs: Club[] = [
  {
    id: 'scout-association',
    name: 'Scout Association',
    category: 'Movement',
    patron: 'Ms. Ndathi',
    meetingDay: 'Thursday, 16:30',
    description:
      'Parade drills, campcraft, outdoor skills, and community service under the Kenya Scouts Association programme.',
    icon: 'Compass',
    patronMessage: [
      'Scouting grows outdoor skills, discipline, and a spirit of service through parade drills, campcraft, and community work under the Kenya Scouts Association programme.',
      'I welcome every learner who is ready to practise with her patrol, try new outdoor skills, and serve others with pride.',
    ],
  },
  {
    id: 'st-john',
    name: 'St. John Ambulance',
    category: 'Movement',
    patron: 'Mr. David Maina',
    meetingDay: 'Thursday, 16:30',
    description:
      'First-aid certification, emergency response drills, and duty cover during school sports and assemblies.',
    icon: 'HeartPulse',
    patronMessage: [
      'St. John Ambulance trains our girls in first aid and emergency response, so they can give careful duty cover during school sports and assemblies.',
      'I welcome learners who are ready to practise these life-saving skills with discipline and a heart for service.',
    ],
  },
  {
    id: 'red-cross',
    name: 'Kenya Red Cross',
    category: 'Movement',
    patron: 'Mrs. Agnes Njeri',
    meetingDay: 'Thursday, 16:30',
    description:
      'First-aid awareness, peer health education, disaster preparedness, and local welfare drives.',
    icon: 'Cross',
    patronMessage: [
      'Kenya Red Cross builds first-aid awareness, peer health education, and disaster preparedness, and it gives our girls a chance to take part in local welfare drives.',
      'I welcome every learner who wants to serve her classmates and community with compassion and responsibility.',
    ],
  },
  {
    id: 'journalism',
    name: 'Journalism Club',
    category: 'Club',
    patron: 'Mr. Waiharo',
    meetingDay: 'Thursday, 16:30',
    description:
      'Term newsletter reporting, assembly news briefs, debating, writing practice, and event photography.',
    icon: 'Newspaper',
    patronMessage: [
      'Journalism Club is where our girls practise reporting for the term newsletter and assembly news briefs, along with debating, writing, and event photography.',
      'I welcome every learner who is ready to write clearly, speak with confidence, and tell the story of Mumbi Girls with honesty.',
    ],
  },
  {
    id: 'drama',
    name: 'Drama & Theatre',
    category: 'Club',
    patron: 'Mr. Mwaura',
    meetingDay: 'Thursday, 16:30',
    description:
      'Stage plays, spoken word, choral verse, and rehearsals for the Kenya Schools and Colleges Drama and Music Festivals.',
    icon: 'Theater',
    patronMessage: [
      'Drama and theatre help our girls find their voice through stage plays, spoken word, and choral verse, and through rehearsals for the Kenya Schools and Colleges Drama and Music Festivals.',
      'I welcome learners who are ready to practise with commitment, support their cast, and perform with confidence.',
    ],
  },
  {
    id: 'wildlife',
    name: 'Wildlife & Environmental Club',
    category: 'Club',
    patron: 'Ms. Ndathi',
    meetingDay: 'Thursday, 16:30',
    description:
      'Tree planting on school grounds, environmental conservation projects, and field study trips.',
    icon: 'TreePine',
    patronMessage: [
      'The Wildlife and Environmental Club cares for our surroundings through tree planting on school grounds, conservation projects, and field study trips.',
      'I welcome every learner who is ready to look after the environment and learn from nature with curiosity and respect.',
    ],
  },
];

// ── Sports ──────────────────────────────────────────────────
export const headOfGames: GamesDepartmentMessage = {
  role: 'Head of Games & Athletics',
  name: 'Mr. Solomon Kamau',
  message: [
    'Games and athletics are a core part of boarding life at Mumbi Girls. Every afternoon our learners train with discipline, teamwork, and respect for one another on the court, field, and track.',
    'We enter inter-house leagues and Murang’a County KSSSA championships so that every student who commits to training can represent the school with pride — and grow into a healthier, more confident young woman.',
  ],
};

export const boardingMatron: BoardingMatronMessage = {
  role: 'Boarding Matron',
  name: 'Ann',
  heading: 'Welcome to boarding',
  message: [
    'Dear parents and new boarders, welcome to Mumbi Girls Senior School. Leaving home is a big step, and we want every girl to feel safe, settled and cared for here.',
    'Our dormitories are supervised, and you can always bring a worry, big or small, to the boarding team. We ask each boarder to keep her space tidy, follow the timetable and look out for her friends.',
    'Parents, thank you for trusting us with your daughters. We look forward to meeting you.',
  ],
};

export const sports: Club[] = [
  {
    id: 'volleyball',
    name: 'Volleyball',
    category: 'Sport',
    patron: 'Mr. Mwangi G.',
    meetingDay: 'Daily, 16:00',
    description:
      'School volleyball teams competing in inter-house matches and sub-county, county, and regional KSSSA fixtures.',
    icon: 'CircleDot',
    imageSrc: '/images/sports/volleyball-team-1.jpg',
    gallerySrcs: [
      '/images/sports/volleyball-team-1.jpg',
      '/images/sports/volleyball-team-2.jpg',
      '/images/sports/volleyball-team-3.jpg',
    ],
    videoSrc: '/videos/sports/volleyball.mp4',
    patronMessage: [
      'Volleyball teaches teamwork, timing, and resilience. Every afternoon our girls train to serve, set, and spike with discipline and joy.',
      'I welcome learners who are ready to practise hard, support teammates, and represent Mumbi Girls with pride in every match.',
    ],
  },
  {
    id: 'netball',
    name: 'Netball',
    category: 'Sport',
    patron: 'Mrs. Mary Njoroge',
    meetingDay: 'Daily, 16:00',
    description:
      "Afternoon court training, inter-house competitions, and Murang'a County secondary school tournaments.",
    icon: 'Target',
  },
  {
    id: 'basketball',
    name: 'Basketball',
    category: 'Sport',
    patron: 'Mr. John Omondi',
    meetingDay: 'Daily, 16:00',
    description:
      'Court fundamentals, fitness conditioning, and scheduled inter-school fixtures.',
    icon: 'Circle',
  },
  {
    id: 'hockey',
    name: 'Hockey',
    category: 'Sport',
    patron: 'Mrs. Ann Wangari',
    meetingDay: 'Daily, 16:00',
    description:
      'Field hockey stickwork, positional play, and preparation for KSSSA term games.',
    icon: 'Trophy',
  },
  {
    id: 'athletics',
    name: 'Athletics',
    category: 'Sport',
    patron: 'Mr. Solomon Kamau',
    meetingDay: 'Daily, 05:30 & 16:00',
    description:
      'Track and field training across sprints, middle- and long-distance races, relays, jumps, and throws.',
    icon: 'Footprints',
  },
  {
    id: 'handball',
    name: 'Handball',
    category: 'Sport',
    patron: 'Mrs. Faith Wanjiku',
    meetingDay: 'Daily, 16:00',
    description:
      'Team handball coaching, inter-class matches, and KSSSA tournament participation.',
    icon: 'Hand',
  },
  {
    id: 'football',
    name: 'Football',
    category: 'Sport',
    patron: 'Mr. Matunyo',
    meetingDay: 'Daily, 16:00',
    description:
      'School football squads training for inter-house leagues and Murang’a County KSSSA secondary school championships.',
    icon: 'Circle',
    imageSrc: '/images/sports/football.jpg',
    patronMessage: [
      'Football builds stamina, teamwork, and courage. Our girls train hard every afternoon so they can represent Mumbi Girls with pride on the pitch.',
      'I welcome every learner who is ready to commit to drills, fair play, and supporting her teammates.',
    ],
  },
  {
    id: 'table-tennis',
    name: 'Table Tennis',
    category: 'Sport',
    patron: 'Mr. Kuria',
    meetingDay: 'Daily, 16:00',
    description:
      'Table tennis coaching covering grip, serve, rally control, and recreational-to-competitive singles and doubles play.',
    icon: 'Target',
    imageSrc: '/images/sports/table-tennis.jpg',
    patronMessage: [
      'Table tennis sharpens focus, footwork, and quick decision-making. We practice daily so every girl can enjoy the game and grow her confidence.',
      'Come ready to learn the basics, challenge yourself in rallies, and celebrate progress with your peers.',
    ],
  },
  {
    id: 'badminton',
    name: 'Badminton',
    category: 'Sport',
    patron: 'Mr. Charagu',
    meetingDay: 'Daily, 16:00',
    description:
      'Racket skills, doubles and singles drills, and recreational-to-competitive play for Senior School learners.',
    icon: 'Target',
    imageSrc: '/images/sports/badminton.jpg',
    videoSrc: '/videos/sports/badminton.mp4',
    patronMessage: [
      'Badminton rewards discipline, agility, and sportsmanship. Our sessions blend skill drills with match play so every learner can improve at her own pace.',
      'I invite girls who love racket sports to join us after lessons — bring energy, respect for teammates, and a willingness to practise.',
    ],
  },
];

// ── Daily Routine (05:00 – 22:00) ───────────────────────────
export const dailyRoutine: DailyRoutineItem[] = [
  { time: '05:00', activity: 'Wake up and dormitory preparation' },
  { time: '05:30', activity: 'Morning preps and personal study' },
  { time: '06:30', activity: 'Breakfast in the dining hall' },
  { time: '07:00', activity: 'Morning assembly, inspection, and parade' },
  { time: '07:30', activity: 'Morning lessons begin (Period 1)' },
  { time: '10:00', activity: 'Short tea break' },
  { time: '10:20', activity: 'Mid-morning lessons' },
  { time: '12:40', activity: 'Lunch break' },
  { time: '14:00', activity: 'Afternoon lessons and laboratory practicals' },
  { time: '16:00', activity: 'Games, clubs, and co-curricular activities' },
  { time: '17:30', activity: 'Freshening up and preparation for supper' },
  { time: '18:30', activity: 'Supper' },
  { time: '19:00', activity: 'Supervised evening preps' },
  { time: '21:30', activity: 'Dormitory roll call and evening prayers' },
  { time: '22:00', activity: 'Lights out' },
];

// ── Faith Groups ────────────────────────────────────────────
export const faithGroups: Club[] = [
  {
    id: 'cu',
    name: 'Christian Union (CU)',
    category: 'Faith',
    patron: 'Mr. Alex Kihato',
    meetingDay: 'Midweek fellowship; Sunday service 8:00 a.m. to 11:30 a.m.',
    description:
      'Interdenominational Christian worship, Bible study, choir practice, and peer fellowship.',
    icon: 'Cross',
    // Message from the patron: once Mr. Kihato supplies it, use
    // patronMessage: ['First paragraph.', 'Second paragraph.'],
    patronMessage: null,
  },
  {
    id: 'ca',
    name: 'Catholic Association (CA)',
    category: 'Faith',
    patron: 'Mrs. Maina',
    meetingDay:
      'Midweek prayers according to their programme; Sunday Mass 7:30 a.m. to 10:30 a.m.',
    description:
      'Catholic student fellowship holding weekly prayer, liturgy preparation, and service activities.',
    icon: 'Heart',
    // Message from the patron: once Mrs. Maina supplies it, use
    // patronMessage: ['First paragraph.', 'Second paragraph.'],
    patronMessage: null,
  },
  {
    id: 'muslim',
    name: 'Muslim Student Association',
    category: 'Faith',
    patron: 'No patron at present',
    meetingDay: 'Follows the Mji Mosque timetable',
    description:
      'Muslim students follow the Mji Mosque timetable, including the iftar timetable, which the school allows.',
    icon: 'Moon',
    // No patron yet, so there is no patron message.
    patronMessage: null,
  },
];

// ── Boarding, Meals & Uniform Guide ─────────────────────────
export const boardingSections: BoardingSection[] = [
  {
    id: 'meals',
    title: 'Dining Hall & Meals',
    description:
      'Meals are prepared on campus and served in the school dining hall according to a fixed weekly menu.',
    highlights: [
      'Breakfast, 10:00 tea, hot lunch, and supper served daily',
      'Weekly menu of cereals, legumes, seasonal vegetables, fruit, meat, and milk',
      'Drinking water points and routine kitchen hygiene inspection',
    ],
    icon: 'Utensils',
  },
  {
    id: 'uniform',
    title: 'Official School Uniform',
    description:
      'Students wear the official Mumbi Girls Senior School uniform during classes and official functions. Grade 10 learners wear a white short-sleeved shirt with the embroidered school crest, checked skirt, approved socks, grey tracksuit, and navy blue pullover with white stripes on the neck, cuffs, and waist. Full item lists are issued in the joining instructions.',
    highlights: [
      'White short-sleeved collared shirt with the Mumbi Girls crest on the chest pocket',
      'Blue-and-white checked pleated skirt, navy or royal blue striped socks, and black lace-up leather shoes',
      'Grey tracksuit with white stripes, navy blue pullover with white stripes on the neck, cuffs and waist, and any additional items named in the joining instructions',
    ],
    icon: 'Shirt',
  },
  {
    id: 'welfare',
    title: 'Dormitories, Health & Safety',
    description:
      'All students reside in supervised boarding houses on campus throughout the school term.',
    highlights: [
      '24-hour gate security and house-mistress supervision in dormitories',
      'On-site school sanatorium with hospital referral procedures when required',
      'Guidance and Counselling office and teacher-mentor groups',
    ],
    icon: 'Shield',
  },
];

// ── Downloads ───────────────────────────────────────────────
export const downloads: DownloadItem[] = [
  {
    id: 12,
    title: MOE_2027_CALENDAR.title,
    category: 'Circular',
    level: 'All',
    subject: 'General',
    fileSize: 'Web',
    uploadDate: MOE_2027_CALENDAR.issuedOn,
    department: 'Ministry of Education',
    fileUrl: MOE_2027_CALENDAR.sourceUrl,
  },
  {
    id: 6,
    title: 'Term 1 2025 Exam Timetable',
    category: 'Exam Timetable',
    level: 'All',
    subject: 'General',
    fileSize: '1.2 MB',
    uploadDate: '20/01/2025',
    department: 'Examinations',
    fileUrl: '#',
  },
  {
    id: 9,
    title: 'Term 1 2025 Opening & Reporting Circular (Archived)',
    category: 'Circular',
    level: 'All',
    subject: 'General',
    fileSize: '640 KB',
    uploadDate: '02/01/2025',
    department: 'Administration',
    fileUrl: '#',
  },
  {
    id: 4,
    title: 'Grade 10 Joining Instructions 2025',
    category: 'Admission & Joining Instructions',
    level: 'Grade 10',
    subject: 'General',
    fileSize: '3.1 MB',
    uploadDate: '10/12/2024',
    department: 'Admissions',
    fileUrl: '#',
  },
  {
    id: 5,
    title: 'Official Fee Structure 2025',
    category: 'Fee Structure',
    level: 'All',
    subject: 'General',
    fileSize: '890 KB',
    uploadDate: '05/12/2024',
    department: 'Finance',
    fileUrl: '#',
  },
  {
    id: 7,
    title: 'December 2024 Holiday Assignment — Integrated Sciences',
    category: 'Holiday Assignment',
    level: 'Grade 10',
    subject: 'Sciences',
    fileSize: '3.5 MB',
    uploadDate: '01/11/2024',
    department: 'Sciences',
    fileUrl: '#',
  },
  {
    id: 10,
    title: 'December 2024 Holiday Assignment — Biology & Chemistry',
    category: 'Holiday Assignment',
    level: 'Grade 11',
    subject: 'Sciences',
    fileSize: '2.9 MB',
    uploadDate: '01/11/2024',
    department: 'Sciences',
    fileUrl: '#',
  },
  {
    id: 11,
    title: 'December 2024 Holiday Assignment — History & Geography',
    category: 'Holiday Assignment',
    level: 'Grade 12',
    subject: 'Humanities',
    fileSize: '2.1 MB',
    uploadDate: '01/11/2024',
    department: 'Humanities',
    fileUrl: '#',
  },
  {
    id: 1,
    title: 'December 2024 Holiday Assignment — Mathematics',
    category: 'Holiday Assignment',
    level: 'Form 4',
    subject: 'Mathematics',
    fileSize: '2.4 MB',
    uploadDate: '01/11/2024',
    department: 'Mathematics',
    fileUrl: '#',
  },
  {
    id: 2,
    title: 'December 2024 Holiday Assignment — English & Literature',
    category: 'Holiday Assignment',
    level: 'Form 3',
    subject: 'English',
    fileSize: '1.8 MB',
    uploadDate: '01/11/2024',
    department: 'Languages',
    fileUrl: '#',
  },
  {
    id: 3,
    title: 'Term 3 2024 School Newsletter',
    category: 'Newsletter',
    level: 'All',
    subject: 'General',
    fileSize: '5.2 MB',
    uploadDate: '15/09/2024',
    department: 'Administration',
    fileUrl: '#',
  },
  {
    id: 8,
    title: 'Term 2 2024 School Newsletter',
    category: 'Newsletter',
    level: 'All',
    subject: 'General',
    fileSize: '4.8 MB',
    uploadDate: '15/06/2024',
    department: 'Administration',
    fileUrl: '#',
  },
];

// ── Tenders ─────────────────────────────────────────────────
// Add an open tender by appending an object to this list. It appears on
// /downloads#tenders (English) and /sw/downloads#tenders (Kiswahili).
// Leave the array empty when there are no open tenders; the page shows
// "There are no open tenders at present." Do not invent documents.
//
// Example entry (replace every field with the official notice):
// {
//   id: 'tender-yyyy-01',
//   title: 'Official title as issued by the school',
//   reference: 'Official reference number',
//   closingDate: 'DD/MM/YYYY',
//   fileUrl: '/downloads/tenders/official-filename.pdf',
//   fileSize: '1.2 MB',
// }
export const tenders: Tender[] = [];

// ── Gallery Albums ──────────────────────────────────────────
// Supplied school photographs live under `public/images/school/`.
const serenityAlbumName = 'School Serenity Environ';

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: 'school-campus',
    name: serenityAlbumName,
    description:
      'A look around Mumbi Girls Senior School — parade ground, main gate, classroom wings, courtyard lawns, gazebo, and the Tahidi study area.',
    coverImage: '/images/school/gallery-campus-serenity.jpg',
    images: [
      {
        id: 16,
        src: '/images/school/gallery-campus-serenity.jpg',
        alt: 'Elevated view of campus lawns, palm trees, paths, and blue-pillared buildings',
        width: 1600,
        height: 777,
      },
      {
        id: 22,
        src: '/images/school/gallery-campus-parade.jpg',
        alt: 'Entrance to the school parade and assembly ground with the campus pine and school bus',
        width: 1600,
        height: 900,
      },
      {
        id: 23,
        src: '/images/school/school-bus.jpg',
        alt: 'Mumbi Girls High School yellow school bus parked on campus',
        width: 1600,
        height: 900,
      },
      {
        id: 17,
        src: '/images/school/gallery-campus-green-walk.jpg',
        alt: 'Paved campus walkway with trees and lawns behind low blue walls',
        width: 1600,
        height: 900,
      },
      {
        id: 24,
        src: '/images/school/gallery-campus-chapel-canopy.jpg',
        alt: 'Traveller palms above a campus roof with the chapel and school buildings beyond',
        width: 768,
        height: 1024,
      },
      {
        id: 25,
        src: '/images/school/gallery-campus-upper-wing.jpg',
        alt: 'Cream and blue two-storey classroom wing seen from an upper corridor',
        width: 1024,
        height: 768,
      },
      {
        id: 26,
        src: '/images/school/gallery-campus-courtyard-lawn.jpg',
        alt: 'Campus courtyard lawns and blue railings viewed from an upper walkway',
        width: 1024,
        height: 768,
      },
      {
        id: 27,
        src: '/images/school/gallery-campus-ramp-block.jpg',
        alt: 'Covered ramp and blue railings beside a cream-and-blue classroom block',
        width: 1024,
        height: 768,
      },
      {
        id: 28,
        src: '/images/school/gallery-campus-blue-roof.jpg',
        alt: 'Single-storey campus building with a light blue roof across the green lawn',
        width: 1024,
        height: 768,
      },
      {
        id: 29,
        src: '/images/school/gallery-campus-lawn-palms.jpg',
        alt: 'Open lawn with a traveller palm, water tanks, and trees under a bright sky',
        width: 1024,
        height: 768,
      },
      {
        id: 30,
        src: '/images/school/gallery-campus-water-tanks.jpg',
        alt: 'Curving campus path past water tanks, trees, and flowering shrubs',
        width: 1024,
        height: 768,
      },
      {
        id: 31,
        src: '/images/school/gallery-campus-gazebo.jpg',
        alt: 'Blue-and-white striped gazebo beside a stone school building',
        width: 768,
        height: 1024,
      },
      {
        id: 32,
        src: '/images/school/gallery-campus-gazebo-slope.jpg',
        alt: 'Striped gazebo on the grassy slope below a multi-storey stone block',
        width: 1024,
        height: 768,
      },
      {
        id: 18,
        src: '/images/school/gallery-campus-gate.jpg',
        alt: 'Blue main gate with the school motto Determined to Excel',
        width: 1600,
        height: 900,
      },
      {
        id: 19,
        src: '/images/school/gallery-campus-tahidi.jpg',
        alt: 'Outdoor study tables on the lawn in the Tahidi area',
        width: 1600,
        height: 900,
      },
      {
        id: 20,
        src: '/images/school/gallery-campus-learning-corridors.jpg',
        alt: 'Long covered corridor beside a landscaped courtyard',
        width: 1600,
        height: 823,
      },
      {
        id: 21,
        src: '/images/school/gallery-campus-academic-block.jpg',
        alt: 'Three-storey academic block with blue trim and the Mumbi Girls sign',
        width: 1600,
        height: 900,
      },
    ].map((image) => ({
      ...image,
      caption: serenityAlbumName,
      event: serenityAlbumName,
    })),
  },
  {
    id: 'prefect-body-2025-26',
    name: 'Prefect Body 2025/26',
    description: 'The prefect body in their official uniform and during mentorship.',
    coverImage: '/images/school/gallery-17.jpg',
    images: [
      {
        id: 3,
        src: '/images/school/gallery-17.jpg',
        alt: 'Students assembled outside the school building',
        caption: 'Prefect Body 2025/26 in their official uniform, with our Chief Principal',
        event: 'Prefect Body 2025/26',
        width: 1599,
        height: 899,
      },
      {
        id: 7,
        src: '/images/school/gallery-14.jpg',
        alt: 'Students working together around classroom tables',
        caption: 'Our Prefect Body 2025/26 Mentorship',
        event: 'Prefect Body 2025/26',
        width: 1599,
        height: 899,
      },
    ],
  },
  {
    id: 'technical-contest-10',
    name: '10th Technical Contest',
    description: 'Students celebrating with a prize trophy at our 10th Technical Contest.',
    coverImage: '/images/school/gallery-12.jpg',
    images: [
      {
        id: 13,
        src: '/images/school/gallery-12.jpg',
        alt: 'Students cheering together around a prize trophy',
        caption: 'Students cheering together around a prize trophy (Our 10th Technical contest)',
        event: '10th Technical Contest',
        width: 1599,
        height: 899,
      },
    ],
  },
  {
    id: 'prayer-day-2025',
    name: 'Prayer Day 2025',
    description:
      'Annual thanksgiving service, candidate dedication, and school choir presentations.',
    coverImage: '/images/school/gallery-05.jpg',
    year: 2025,
    images: [
      {
        id: 1,
        src: '/images/school/gallery-05.jpg',
        alt: 'Students gathered in the assembly hall',
        caption: 'Morning thanksgiving service and assembly dedication, Prayer Day 2025',
        event: 'Prayer Day',
        year: 2025,
        width: 1599,
        height: 899,
      },
      {
        id: 2,
        src: '/images/school/gallery-08.jpg',
        alt: 'Students lined up during a school assembly',
        caption: 'Guest sermon and candidate dedication, Prayer Day 2025',
        event: 'Prayer Day',
        year: 2025,
        width: 1599,
        height: 899,
      },
    ],
  },
  {
    id: 'prize-giving-2025',
    name: 'Prize Giving 2025',
    description: 'Students and staff at the 2025 prize-giving celebration.',
    coverImage: '/images/school/gallery-06.jpg',
    year: 2025,
    images: [
      {
        id: 4,
        src: '/images/school/gallery-06.jpg',
        alt: 'Students and staff standing together with a prize trophy',
        caption: 'Annual prize-giving assembly',
        event: 'Prize Giving',
        year: 2025,
        width: 1599,
        height: 899,
      },
      {
        id: 5,
        src: '/images/school/gallery-07.jpg',
        alt: 'Student receiving a school trophy',
        caption: 'Trophy presentation',
        event: 'Prize Giving',
        year: 2025,
        width: 1599,
        height: 899,
      },
      {
        id: 6,
        src: '/images/school/gallery-09.jpg',
        alt: 'Students celebrating with a school trophy',
        caption: 'Students celebrating with a school trophy',
        event: 'Prize Giving',
        year: 2025,
        width: 1599,
        height: 899,
      },
    ],
  },
  {
    id: 'stem-fair-2025',
    name: 'STEM Innovation Fair 2025',
    description:
      "Student science, agriculture, and computing exhibits entered at the 2025 Murang'a County STEM Fair.",
    coverImage: '/images/school/gallery-04.jpg',
    year: 2025,
    images: [
      {
        id: 9,
        src: '/images/school/gallery-04.jpg',
        alt: 'Students gathered near the campus entrance',
        caption: 'Certificate and trophy presentation at the 2025 STEM Innovation Fair',
        event: 'STEM Innovation Fair',
        year: 2025,
        width: 1599,
        height: 899,
      },
      {
        id: 14,
        src: '/images/school/gallery-15.jpg',
        alt: 'Students sharing a meal during a school event',
        event: 'STEM Innovation Fair',
        year: 2025,
        width: 1536,
        height: 864,
      },
    ],
  },
  {
    id: 'ksssa-sports-2025',
    name: 'KSSSA Sports 2025',
    description:
      'Inter-school athletics, volleyball fixtures, and awards from the 2025 KSSSA term games.',
    coverImage: '/images/school/gallery-10.jpg',
    year: 2025,
    images: [
      {
        id: 10,
        src: '/images/school/gallery-10.jpg',
        alt: 'Students celebrating outdoors with school staff',
        caption: 'Track and field events during the 2025 KSSSA games',
        event: 'KSSSA Sports',
        year: 2025,
        width: 1599,
        height: 899,
      },
      {
        id: 11,
        src: '/images/school/gallery-18.jpg',
        alt: 'Students posing together on the school grounds',
        caption: 'School volleyball fixture during the 2025 KSSSA tournament',
        event: 'KSSSA Sports',
        year: 2025,
        width: 1599,
        height: 899,
      },
      {
        id: 12,
        src: '/images/school/gallery-23.jpg',
        alt: 'Students gathered in a garden for a group photo',
        caption: 'Awards presentation at the close of the 2025 KSSSA games',
        event: 'KSSSA Sports',
        year: 2025,
        width: 1599,
        height: 899,
      },
    ],
  },
];

// ── School Anthems ──────────────────────────────────────────
export const schoolAnthem = {
  english: {
    title: "Mumbi Girls' Senior School Anthem",
    verses: [
      'Oh God Almighty, fount of knowledge,\nAll that we cherish to you we pledge,\nThe spring of virtue and honour and homage.\nOh Lord, we trust you to be our hedge.',
      'We all envision greatness and honour,\nVirtue and goodness is at our core,\nThe all-round person the theme of our classes,\nOur Mumbi moulds nothing but the best.',
      'Our banner shall rise high, firm on its base,\nOur name shall be held high in all grace,\nOur Mumbi shall prosper like trees by the waters,\nBearing the fruits to serve us all our days.',
    ],
    refrain:
      "Mumbi's the gem that gleams so bright,\nMumbi's the star that gives much light (coz we are)\nDetermined to excel, (we are)\nDetermined to excel.",
  },
};
