export type DoorId = 'about' | 'skills' | 'projects' | 'journey' | 'goals' | 'contact';

export interface DoorConfig {
  id: DoorId;
  number: string;
  title: string;
  subtitle: string;
  architecturalStyle: string;
  accentColor: string;
  doorColor: string;
  trimColor: string;
  roughness: number;
  metalness: number;
}

export interface SkillItem {
  id: string;
  name: string;
  status: string;
  isLearning?: boolean;
  description: string;
  focusAreas: string[];
  accent: string;
}

export type ProjectCategory =
  | 'Barchasi'
  | "Do'kon va Katalog"
  | 'Media va Kreativ'
  | 'Tabiat va Sayohat'
  | 'Xizmat va Interaktiv';

export interface ProjectItem {
  id: number;
  number: string;
  title: string;
  url: string;
  category: Exclude<ProjectCategory, 'Barchasi'>;
  description: string;
  technologies: string[];
  previewVariant:
    | 'game'
    | 'personal'
    | 'phones'
    | 'bmw'
    | 'nature'
    | 'creative'
    | 'pharmacy'
    | 'plate'
    | 'hospital'
    | 'menswear'
    | 'marvel'
    | 'music'
    | 'books'
    | 'weather'
    | 'foot'
    | 'map'
    | 'travel'
    | 'ocean';
  imageUrl: string;
}

export interface JourneyMilestone {
  step: string;
  title: string;
  phase: string;
  description: string;
}

export interface GoalItem {
  number: string;
  title: string;
  description: string;
  horizon: string;
}

export interface DeveloperProfile {
  fullName: string;
  shortName: string;
  profession: string;
  greeting: string;
  bio: string;
  interests: string[];
  portraitUrl: string;
  corridorBackdropUrl: string;
  finalTagline: string;
}

export const STUDIO_IMAGE_PRESETS: { label: string; url: string }[] = [
  { label: "O'yin va Kreativ Kub", url: '/src/assets/images/arcade_creative_project_1796737848026.jpg' },
  { label: 'Smartfonlar Studiyasi', url: '/src/assets/images/smartphones_tech_showcase_1796737848261.jpg' },
  { label: 'BMW Avto Studiya', url: '/src/assets/images/luxury_bmw_automotive_1796737102650.jpg' },
  { label: 'Tibbiyot va Dorixona', url: '/src/assets/images/medical_clinic_architecture_1796737848180.jpg' },
  { label: "Erkaklar Kiyim Do'koni", url: '/src/assets/images/menswear_atelier_collection_1796737847859.jpg' },
  { label: 'Kino va Kitoblar Zali', url: '/src/assets/images/cinema_books_library_1796737848586.jpg' },
  { label: 'Musiqa va Vinil Studiyasi', url: '/src/assets/images/cinema_music_studio_1796737102908.jpg' },
  { label: 'Sayohat va Ob-havo', url: '/src/assets/images/travel_weather_horizon_1796737849769.jpg' },
  { label: 'Okean va Tabiat', url: '/src/assets/images/ocean_nature_expedition_1796737104912.jpg' },
  { label: 'Cheksiz Koridor', url: '/src/assets/images/infinite_corridor_backdrop_1796737101709.jpg' },
  { label: 'Dasturchi Portreti', url: '/src/assets/images/developer_editorial_portrait_1796737101774.jpg' },
];

export const DEVELOPER_INFO: DeveloperProfile = {
  fullName: 'Bohodirov Muhammadaziz',
  shortName: 'Muhammadaziz',
  profession: 'Frontend Developer',
  greeting: 'Salom, men Muhammadaziz!',
  bio: "Men zamonaviy, qulay va kreativ veb-saytlar yaratishga qiziqadigan dasturchiman. Har bir loyihada yangi bilimlar olish, dizayn va funksionallikni birlashtirishga intilaman.",
  interests: [
    'Zamonaviy veb-dasturlash',
    'Interaktiv UI/UX dizayn',
    '3D veb-tajribalar',
    'Kreativ animatsiyalar',
    'Moslashuvchan veb-saytlar yaratish',
  ],
  portraitUrl: '/src/assets/images/developer_editorial_portrait_1796737101774.jpg',
  corridorBackdropUrl: '/src/assets/images/infinite_corridor_backdrop_1796737101709.jpg',
  finalTagline: 'Har bir eshik ortida — yangi imkoniyat. Har bir loyihada — yangi tajriba.',
};

export const DOORS: DoorConfig[] = [
  {
    id: 'about',
    number: '01',
    title: 'MEN HAQIMDA',
    subtitle: 'Shaxsiyat, qiziqishlar va ijodiy qarash',
    architecturalStyle: 'Obsidian va Oltin Monolit',
    accentColor: '#C9A76A',
    doorColor: '#151821',
    trimColor: '#C9A76A',
    roughness: 0.35,
    metalness: 0.65,
  },
  {
    id: 'skills',
    number: '02',
    title: "KO'NIKMALARIM",
    subtitle: 'Asosiy texnologiyalar va tajriba',
    architecturalStyle: "Po'lat Ko'k Shisha Portali",
    accentColor: '#607DAB',
    doorColor: '#121824',
    trimColor: '#8CA6CE',
    roughness: 0.25,
    metalness: 0.8,
  },
  {
    id: 'projects',
    number: '03',
    title: 'LOYIHALARIM',
    subtitle: 'Amaliy veb-loyihalar galereyasi',
    architecturalStyle: 'Shampan Bronza Galereyasi',
    accentColor: '#C9A76A',
    doorColor: '#191614',
    trimColor: '#D6B67B',
    roughness: 0.3,
    metalness: 0.85,
  },
  {
    id: 'journey',
    number: '04',
    title: "MENING YO'LIM",
    subtitle: "O'rganish bosqichlari va rivojlanish",
    architecturalStyle: 'Chiziqli Bazalt Darvoza',
    accentColor: '#9FB3D1',
    doorColor: '#13161D',
    trimColor: '#999DA8',
    roughness: 0.45,
    metalness: 0.55,
  },
  {
    id: 'goals',
    number: '05',
    title: 'MAQSADLARIM',
    subtitle: 'Kelajak rejalari va intilishlar',
    architecturalStyle: 'Yorug‘lik Qirrali Eshik',
    accentColor: '#C9A76A',
    doorColor: '#161922',
    trimColor: '#C9A76A',
    roughness: 0.28,
    metalness: 0.78,
  },
  {
    id: 'contact',
    number: '06',
    title: "BOG'LANISH",
    subtitle: 'Hamkorlik va aloqa kanallari',
    architecturalStyle: 'Sukunat va Muloqot Xonasi',
    accentColor: '#607DAB',
    doorColor: '#11141C',
    trimColor: '#B59B6D',
    roughness: 0.4,
    metalness: 0.7,
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    status: 'Mustahkam poydevor',
    description:
      "Semantik tuzilma, qulaylik (accessibility) tamoyillari va qidiruv tizimlariga mos toza veb-sahifa arxitekturasini yaratish.",
    focusAreas: ['Semantik teglar', 'SEO tuzilmasi', 'Formalar va media'],
    accent: '#C9A76A',
  },
  {
    id: 'css3',
    name: 'CSS3',
    status: 'Mustahkam poydevor',
    description:
      "Flexbox, CSS Grid, moslashuvchan (responsive) dizayn, murakkab o'tishlar, 3D transformatsiyalar va nafis vizual stillar.",
    focusAreas: ['Grid & Flexbox', '3D Transformlar', 'Responsive dizayn'],
    accent: '#607DAB',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    status: 'Faol amaliyot',
    description:
      "Interaktiv mantiq, DOM bilan ishlash, hodisalar boshqaruvi va foydalanuvchi harakatlariga jonli javob beruvchi funksionallik.",
    focusAreas: ['ES6+ sintaksis', 'DOM & Events', 'Asinxron mantiq'],
    accent: '#C9A76A',
  },
  {
    id: 'react',
    name: 'React',
    status: "O'rganilmoqda",
    isLearning: true,
    description:
      "Komponentlarga asoslangan zamonaviy interfeyslar, holat boshqaruvi (state) va kengaytiriladigan SPA ilovalar qurishni o'zlashtirish.",
    focusAreas: ['Komponent arxitekturasi', 'Hooks va State', 'Zamonaviy UI'],
    accent: '#607DAB',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Barchasi',
  "Do'kon va Katalog",
  'Media va Kreativ',
  'Tabiat va Sayohat',
  'Xizmat va Interaktiv',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    number: '01',
    title: "O'yin",
    url: 'https://oyin-7xnt.netlify.app/',
    category: 'Xizmat va Interaktiv',
    description:
      "Brauzerda ishlovchi interaktiv mini-o'yin loyihasi. Tezkor reaksiya, ballarni hisoblash va dinamik vizual boshqaruvga ega.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'game',
    imageUrl: '/src/assets/images/arcade_creative_project_1796737848026.jpg',
  },
  {
    id: 2,
    number: '02',
    title: 'Personal Website',
    url: 'https://muhammadaziz-hwnr.netlify.app',
    category: 'Media va Kreativ',
    description:
      "Shaxsiy brend va ijodiy yo'nalishni taqdim etuvchi zamonaviy shaxsiy veb-sayt. Qulay navigatsiya va tartibli sahifa tuzilmasi.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'personal',
    imageUrl: '/src/assets/images/developer_editorial_portrait_1796737101774.jpg',
  },
  {
    id: 3,
    number: '03',
    title: 'Telefonlar',
    url: 'https://telfonlar-lq10.netlify.app',
    category: "Do'kon va Katalog",
    description:
      "Zamonaviy smartfonlar va mobil qurilmalar katalogi. Modellarni taqqoslash va texnik xususiyatlarni ko'rish uchun qulay interfeys.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'phones',
    imageUrl: '/src/assets/images/smartphones_tech_showcase_1796737848261.jpg',
  },
  {
    id: 4,
    number: '04',
    title: 'BMW',
    url: 'https://bmw-wjq7.netlify.app',
    category: 'Media va Kreativ',
    description:
      "Premium avtomobil brendi ruhida yaratilgan vizual veb-loyiha. Dinamik galereya, kuchli kontrastlar va hashamatli taqdimot.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'bmw',
    imageUrl: '/src/assets/images/luxury_bmw_automotive_1796737102650.jpg',
  },
  {
    id: 5,
    number: '05',
    title: 'Nature',
    url: 'https://nature-v2kl.netlify.app',
    category: 'Tabiat va Sayohat',
    description:
      "Tabiat go'zalliklari va ekologik manzaralarga bag'ishlangan atmosfera veb-sayti. Sokin ranglar va nafis kompozitsiya.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'nature',
    imageUrl: '/src/assets/images/ocean_nature_expedition_1796737104912.jpg',
  },
  {
    id: 6,
    number: '06',
    title: 'Creative Project',
    url: 'https://8au0.netlify.app/',
    category: 'Media va Kreativ',
    description:
      "Kreativ dizayn g'oyalari va noan'anaviy vizual yondashuvlarni sinovdan o'tkazuvchi eksperimental veb-tajriba.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'creative',
    imageUrl: '/src/assets/images/infinite_corridor_backdrop_1796737101709.jpg',
  },
  {
    id: 7,
    number: '07',
    title: 'Dorixona',
    url: 'https://dorixona-ns1d.netlify.app',
    category: "Do'kon va Katalog",
    description:
      "Onlayn dorixona va tibbiy vositalar katalogi. Tushunarli toifalar, tezkor qidiruv va ishonchli vizual tuzilma.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'pharmacy',
    imageUrl: '/src/assets/images/medical_clinic_architecture_1796737848180.jpg',
  },
  {
    id: 8,
    number: '08',
    title: 'Avto Raqam',
    url: 'https://avto-raqam-6rum.netlify.app',
    category: 'Xizmat va Interaktiv',
    description:
      "Avtomobil davlat raqamlarini tanlash va ko'rishga mo'ljallangan maxsus interaktiv xizmat interfeysi.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'plate',
    imageUrl: '/src/assets/images/luxury_bmw_automotive_1796737102650.jpg',
  },
  {
    id: 9,
    number: '09',
    title: 'Shifoxona',
    url: 'https://shifoxona-mba9.netlify.app',
    category: 'Xizmat va Interaktiv',
    description:
      "Tibbiyot markazi va shifoxona xizmatlari uchun yaratilgan rasmiy ko'rinishdagi informatsion veb-portal.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'hospital',
    imageUrl: '/src/assets/images/medical_clinic_architecture_1796737848180.jpg',
  },
  {
    id: 10,
    number: '10',
    title: "Erkaklar Kiyim Do'koni",
    url: 'https://erkaklar-kiyim-dokoni-xzzs.netlify.app',
    category: "Do'kon va Katalog",
    description:
      "Erkaklar kiyim-kechak kolleksiyalari uchun uslubiy onlayn do'kon vitrinasi. Toza tipografiya va mahsulot kartalari.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'menswear',
    imageUrl: '/src/assets/images/menswear_atelier_collection_1796737847859.jpg',
  },
  {
    id: 11,
    number: '11',
    title: 'Marvel Kinolari',
    url: 'https://marvel-kinolari.netlify.app',
    category: 'Media va Kreativ',
    description:
      "Mashhur kinoolam filmlari va qahramonlari jamlangan kino-galereya. Kinematografik uslub va qulay ko'rish tajribasi.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'marvel',
    imageUrl: '/src/assets/images/cinema_books_library_1796737848586.jpg',
  },
  {
    id: 12,
    number: '12',
    title: 'Music',
    url: 'https://music-sv05.netlify.app',
    category: 'Media va Kreativ',
    description:
      "Musiqiy treklar va audio muhit uchun yaratilgan nafis pleyer interfeysi. Ritm, silliq boshqaruv va zamonaviy ko'rinish.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'music',
    imageUrl: '/src/assets/images/cinema_music_studio_1796737102908.jpg',
  },
  {
    id: 13,
    number: '13',
    title: 'Kitoblar',
    url: 'https://kitob-h0k3.netlify.app',
    category: "Do'kon va Katalog",
    description:
      "Elektron va bosma kitoblar kutubxonasi hamda katalogi. Mutolaa ixlosmandlari uchun tartibli va sokin dizayn.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'books',
    imageUrl: '/src/assets/images/cinema_books_library_1796737848586.jpg',
  },
  {
    id: 14,
    number: '14',
    title: 'Ob-havo',
    url: 'https://ob-havo-u977.netlify.app',
    category: 'Xizmat va Interaktiv',
    description:
      "Shaharlar bo'yicha ob-havo ma'lumotlari va harorat ko'rsatkichlarini aks ettiruvchi zamonaviy ma'lumot ilovasi.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'weather',
    imageUrl: '/src/assets/images/travel_weather_horizon_1796737849769.jpg',
  },
  {
    id: 15,
    number: '15',
    title: 'Foot',
    url: 'https://agent-6b141793941f43446825605a--foot-mk9d.netlify.app/',
    category: "Do'kon va Katalog",
    description:
      "Sport poyabzallari va futbol madaniyatiga bag'ishlangan dinamik vitrina. Kuchli vizual urg'u va zamonaviy maket.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'foot',
    imageUrl: '/src/assets/images/menswear_atelier_collection_1796737847859.jpg',
  },
  {
    id: 16,
    number: '16',
    title: 'Map',
    url: 'https://agent-6b1419957c163057709c9630--map-uybt.netlify.app/',
    category: 'Xizmat va Interaktiv',
    description:
      "Hududlar va manzillarni ko'rsatishga qaratilgan interaktiv xarita interfeysi. Qulay navigatsiya va aniq belgilar.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'map',
    imageUrl: '/src/assets/images/travel_weather_horizon_1796737849769.jpg',
  },
  {
    id: 17,
    number: '17',
    title: 'Sayohat',
    url: 'https://sayohat-qg5r.netlify.app',
    category: 'Tabiat va Sayohat',
    description:
      "Sayohat yo'nalishlari va turistik maskanlarni tanishtiruvchi ilhomlantiruvchi veb-platforma.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'travel',
    imageUrl: '/src/assets/images/travel_weather_horizon_1796737849769.jpg',
  },
  {
    id: 18,
    number: '18',
    title: 'Ocean',
    url: 'https://ocean-2yqb.netlify.app',
    category: 'Tabiat va Sayohat',
    description:
      "Okeanlar olami, chuqur moviy ranglar palitrasi va sokin animatsiyalar bilan bezatilgan vizual veb-tajriba.",
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    previewVariant: 'ocean',
    imageUrl: '/src/assets/images/ocean_nature_expedition_1796737104912.jpg',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    step: '01',
    phase: 'Poydevor',
    title: 'HTML asoslari',
    description:
      "Veb-sahifalarning tuzilishi, semantik teglar, hujjat ierarxiyasi va toza kod yozish madaniyatini o'rganish bilan dasturlash olamiga kirib keldim.",
  },
  {
    step: '02',
    phase: 'Uslub va shakl',
    title: 'CSS va moslashuvchan dizayn',
    description:
      "Flexbox, CSS Grid, ranglar uyg'unligi, animatsiyalar hamda telefon, planshet va desktop ekranlarga moslashuvchan (responsive) sahifalar qurishni o'zlashtirdim.",
  },
  {
    step: '03',
    phase: 'Mantiq va harakat',
    title: 'JavaScript dasturlash',
    description:
      "Statik sahifalarni jonlantirish, DOM boshqaruvi, foydalanuvchi hodisalari bilan ishlash va algoritmik fikrlashni amalda qo'llay boshladim.",
  },
  {
    step: '04',
    phase: 'Amaliy tajriba',
    title: 'Real veb-loyihalar yaratish',
    description:
      "Turli mavzularda 18 ta mustaqil veb-loyiha yaratib, har birida yangi dizayn yechimlari, interaktiv elementlar va haqiqiy foydalanuvchi tajribasini sinab ko'rdim.",
  },
  {
    step: '05',
    phase: 'Yangi bosqich',
    title: 'React olamini boshlash',
    description:
      "Komponentlarga asoslangan arxitektura, qayta ishlatiluvchi interfeys qismlari va zamonaviy frontend ekotizimini o'rganishga kirishdim.",
  },
  {
    step: '06',
    phase: 'Davomiy yuksalish',
    title: 'Professional Frontend sari',
    description:
      "Murakkab interaktiv veb-ilovalar, 3D veb-tajribalar va yuqori sifatli raqamli mahsulotlar yaratuvchi professional Frontend Developer bo'lish yo'lida tinimsiz izlanmoqdaman.",
  },
];

export const GOALS: GoalItem[] = [
  {
    number: '01',
    horizon: 'Texnik mahorat',
    title: 'Reactni mukammal o‘rganish',
    description:
      "React ekotizimi, hooklar, holat boshqaruvi va yuqori samaradorlikka ega komponent arxitekturasini chuqur egallash.",
  },
  {
    number: '02',
    horizon: 'Zamonaviy stek',
    title: "Ilg'or frontend texnologiyalarini o'zlashtirish",
    description:
      "TypeScript, zamonaviy animatsiya kutubxonalari va 3D veb-texnologiyalarni amaliyotda erkin qo'llash darajasiga chiqish.",
  },
  {
    number: '03',
    horizon: 'Vizual did',
    title: 'UI/UX dizayn mahoratini oshirish',
    description:
      "Foydalanuvchi psixologiyasi, tipografiya, mikro-animatsiyalar va estetik muvozanatni har bir interfeysda mukammallashtirish.",
  },
  {
    number: '04',
    horizon: 'Katta loyihalar',
    title: 'Murakkab veb-ilovalar yaratish',
    description:
      "Oddiy sahifalardan tashqariga chiqib, keng qamrovli, real muammolarni hal qiluvchi interaktiv tizimlar va veb-ilovalar qurish.",
  },
  {
    number: '05',
    horizon: 'Shaxsiy brend',
    title: 'Professional portfolio rivojlantirish',
    description:
      "Har bir yangi loyiha bilan sifat darajasini oshirib, xalqaro standartlarga mos kuchli muhandislik va dizayn portfoliosini shakllantirish.",
  },
  {
    number: '06',
    horizon: 'Asosiy maqsad',
    title: "Tajribali Frontend Developer bo'lish",
    description:
      "Kuchli jamoalar bilan yirik raqamli mahsulotlar yaratish va foydalanuvchilar uchun esda qolarli raqamli tajribalar taqdim etish.",
  },
];
