// Mock data for Klima97 website

export const contactInfo = {
  phones: ['+36 20 806 4197', '+36 30 814 7227'],
  email: 'info@klima97.hu',
  openingHours: {
    weekdays: '8:00 - 19:00',
    saturday: '8:00 - 12:00',
    sunday: 'Zárva'
  },
  location: 'Budapest',
  fgasId: '1000000083168'
};

export const services = [
  {
    id: 1,
    title: 'Klímaszerelés',
    description: 'Esztétikus kivitelezés, megfizethető és prémium márkák. Professzionális telepítés akár 1 héten belül.',
    icon: 'snowflake',
    features: ['Ingyenes helyszíni felmérés', 'Esztétikus csővezetés', 'Garanciával'],
    isPopular: true
  },
  {
    id: 2,
    title: 'Villanyszerelés',
    description: 'Villanyszerelők is vagyunk, így bármilyen klíma bekötési igényt meg tudunk oldani. Szakszerű elektromos munkák.',
    icon: 'zap',
    features: ['Klíma bekötés', 'Elektromos hálózat kiépítés', 'Biztonsági felülvizsgálat']
  },
  {
    id: 3,
    title: 'Karbantartás és tisztítás',
    description: 'Éves tisztítás és karbantartás, hogy ne legyen koszos és ne fogyasszon sokat a gép.',
    icon: 'wrench',
    features: ['Éves szerviz', 'Hatékonyság növelés', 'Megelőző karbantartás']
  },
  {
    id: 4,
    title: 'Klímajavítás',
    description: 'Gyors és hatékony javítási szolgáltatás minden klímatípushoz. Diagnosztika és alkatrészcsere garanciával.',
    icon: 'tool',
    features: ['Gyors hibaelhárítás', 'Eredeti alkatrészek', 'Garanciális javítás']
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Nagy Péter',
    location: 'Dunakeszi',
    text: 'Nagyon rendesek voltak a srácok, nem hagytak port a fúrás után a szőnyegen! Precíz munka, ajánlom mindenkinek.',
    rating: 5,
    date: '2025.11'
  },
  {
    id: 2,
    name: 'Kovács Mária',
    location: 'Budapest, XIII. kerület',
    text: 'Végre egy klímaszerelő cég, ahol tényleg 48 órán belül visszahívtak! A telepítés gyors és szakszerű volt, a fiúk mindent tisztán hagytak.',
    rating: 5,
    date: '2025.10'
  },
  {
    id: 3,
    name: 'Szabó András',
    location: 'Gödöllő',
    text: 'A gázfűtés kiváltására kerestem megoldást. A Klima97 csapata részletesen elmagyarázta a lehetőségeket, és tökéletes rendszert telepítettek. A fűtésszámlám fele lett!',
    rating: 5,
    date: '2026.01'
  },
  {
    id: 4,
    name: 'Tóth Eszter',
    location: 'Vác',
    text: 'Profi hozzáállás elejétől a végéig. Az árajánlat fix volt, nem kellett plusz költségekkel számolnom. A beüzemelés után még megtanítottak a távirányító használatára is.',
    rating: 5,
    date: '2025.12'
  }
];

export const brands = [
  'Fisher',
  'Gree',
  'AUX',
  'Polar',
  'Daikin',
  'Fujitsu',
  'Mitsubishi',
  'Midea',
  'TCL'
];

export const workProcess = [
  {
    step: 1,
    title: 'Ingyenes felmérés',
    description: 'Kimegyünk, megtervezzük a legjobb helyet a beltéri egységnek, és felmérjük az igényeket.'
  },
  {
    step: 2,
    title: 'Fix áras ajánlat',
    description: 'Nincsenek meglepetések a végén. Amit leírtunk, annyit fizetsz - átlátható árazás.'
  },
  {
    step: 3,
    title: 'Profi telepítés',
    description: 'Gyors, tiszta és szakszerű munka F-gáz azonosítóval. Ipari porszívóval dolgozunk.'
  },
  {
    step: 4,
    title: 'Oktatás és takarítás',
    description: 'Megmutatjuk a távirányító használatát, összetakarítunk, és úgy hagyjuk ott a lakást, ahogy találtuk.'
  }
];

export const faqs = [
  {
    id: 1,
    question: 'Mikor kell elvégezni a klíma karbantartást?',
    answer: 'Az éves karbantartást ideális esetben évente egyszer, a fűtési/hűtési szezon előtt érdemes elvégezni. Ezt általában tavasszal vagy ősszel javasoljuk. A rendszeres karbantartás meghosszabbítja a klíma élettartamát és csökkenti az energiafogyasztást.'
  },
  {
    id: 2,
    question: 'Milyen klíma márkát érdemes választani?',
    answer: 'A márkaválasztás függ a költségvetéstől és az igényektől. Megfizethető kategóriában a Gree, AUX és Midea kiváló ár-érték arányt kínál. Prémium minőségben a Daikin, Fujitsu és Mitsubishi a legmegbízhatóbb. Szívesen segítünk a kiválasztásban az ingyenes felmérés során!'
  },
  {
    id: 3,
    question: 'Vállalnak kiszállást Érden, Vácon, Dunakeszin?',
    answer: 'Igen! Budapest és teljes Pest megye területén vállalunk szerelést és karbantartást. Érd, Vác, Dunakeszi, Gödöllő - mindenhova kimegyünk ingyenes felméréssel.'
  },
  {
    id: 4,
    question: 'Mennyi idő alatt történik a klíma telepítés?',
    answer: 'A felmérést követően általában 5-10 napon belül meg tudjuk csinálni a telepítést. Sürgős esetben akár 48 órán belül is tudunk szerelni. Egy átlagos lakásklíma telepítése 4-6 órát vesz igénybe.'
  },
  {
    id: 5,
    question: 'Milyen garanciát vállalnak?',
    answer: 'Az általunk telepített klímákra a gyártói garancia mellett vállalási garanciát is adunk. Ez azt jelenti, hogy a szerelés minőségére is garancia vonatkozik. A konkrét garancia időtartama a választott géptől függően akár 5 év is lehet.'
  }
];

export const winterPromotion = {
  active: true,
  title: 'TÉLI AKCIÓ',
  discount: '15%',
  description: 'December-Február között telepített klímákra extra kedvezmény!',
  validUntil: '2025. február 28.'
};
