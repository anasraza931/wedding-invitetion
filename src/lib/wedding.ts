export const WEDDING_ISO = "2027-01-06T19:30:00+05:30";
export const WEDDING_END_ISO = "2027-01-06T23:30:00+05:30";
export const TIMEZONE = "Asia/Kolkata";


export const GROOM = {
  name: "Suhel Khan",
  parents: "Son of Mr. Ameer Khan & Mrs. Sayra Bano",
};

export const BRIDE = {
  name: "Nosheen ",
  parents: "Daughter of Mr.Zahur Hussain & Mrs. Naziya Begum",
};

export const VENUE = {
name: "Wedding Residence",
  line1: "Residence",
  line2: "Dabok",
  city: " Rajasthan 313024",
  full: "Residence , Dabok, Rajasthan, India",
  mapsQuery: "Dabok, Rajasthan, India",
  coords: { lat: 24.6228402,
  lng: 73.8660119, },
};

export const MUSIC_VIDEO_ID = "WzlO79d3S8c";



function px(id: number, w: number, h: number) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}

export const IMG = {
  heroPalace: px(33658452, 1200, 1600),
  mosqueArch: px(35236698, 1000, 1400),
  lantern: px(20790895, 900, 1200),
  chandelier: px(32391306, 1000, 1300),

  nikah: "/image/nikah img.webp",
  nikahMosque: px(39367593, 900, 700),
  nikahCouple: px(17452104, 900, 700),
  muslimCouple: px(36231699, 900, 700),
  rings: px(38680060, 900, 700),

  floralCouple: px(34997322, 900, 1100),
  mehndi: px(36581308, 900, 700),
  mehndiHands: px(34245192, 900, 700),
  mehndiJewel: px(30370332, 900, 700),

  haldi: px(27960941, 900, 700),
  haldiJoy: px(33078537, 900, 700),
  haldiClose: px(33786314, 900, 700),

  baraat: "/image/baraat (1).png",
  baraatNight: px(24334592, 900, 700),
  baraatHorse: px(35457634, 900, 700),

  ratiJagran: "/image/ratijajran.png",

  reception: "/image/walima.png",
  receptionCouple: px(36404288, 900, 700),
  receptionCake: px(36404288, 900, 700),

  venue: px(35236698, 900, 700),

  mehfil: "/image/mehfil.jpg",
  walima: "/image/walima.png",
};


export type Festivity = {
  id: string;
  name: string;
  arabic: string;
  day: string;
  date: string;
  time: string;
  place: string;
  accent: string;
  image: string;
  note: string;
  icon: string;
  color?: string;
};


export const FESTIVITIES: Festivity[] = [
  {
    id: "mehfil",
    name: "Mehfil-E-Milad",
    arabic: "محفل",
    day: "Monday",
    date: "4 January 2027",
    time: "After Isha Namaz - 10PM",
    place: "Residence, Dabok",
    accent: "#e2d1ea",
    image: IMG.mehfil,
    note: "An evening of prayers, blessings and remembrance.",
    icon: "🤲",
  },

  {
    id: "baraat",
    name: "Baraat",
    arabic: "برات",
    day: "Tuesday",
    date: "05 January 2027",
    time: "5:30 PM (After Asr Namaz)",
    place: "Residence, Dabok",
    accent: "#f6ccd3",
    image: IMG.baraat,
    note: "The Baraat will depart from Dabok for Raza Bagh, Alipura.",
    icon: "🐎",
  },

  {
    id: "nikah",
    name: "Nikah Ceremony",
    arabic: "نکاح",
    day: "Tuesday",
    date: "05 January 2027",
    time: "9:00 PM",
    place: "Alipura, Raza Bagh",
    accent: "#f7e6a8",
    image: IMG.nikah,
    note: "A beautiful beginning of a blessed journey together.",
    icon: "🖋️",
  },

  {
    id: "walima",
    name: "Reception Dinner",
    arabic: "دعوتِ ولیمہ",
    day: "Wednesday",
    date: "06 January 2027",
    time: "7:30 PM",
    place: "Residence",
    accent: "#f7e6a8",
    image: IMG.reception,
    note: "Join us for an evening of celebration, dinner and blessings.",
    icon: "✨",
  },
];


export const STORY: Array<{
  image: string;
  title: string;
  caption: string;
}> = [
  {
    image: IMG.muslimCouple,
    title: "The day we met",
    caption: "A chance meeting at a family Eid gathering in 2021.",
  },
  {
    image: IMG.mehndiHands,
    title: "Everyday magic",
    caption: "Long calls, shared biryani and slowly becoming each other's home.",
  },
  {
    image: IMG.nikahMosque,
    title: "The dua",
    caption: "We asked our families, and they asked for blessings.",
  },
  {
    image: IMG.rings,
    title: "She said yes",
    caption: "Under the lanterns of Udaipur, with rings and trembling hands.",
  },
  {
    image: IMG.floralCouple,
    title: "Ready for forever",
    caption: "06 january 2027 — and we would love for you to be there.",
  },
];


export const MAP_EMBED = `https://maps.google.com/maps?q=${VENUE.mapsQuery}&z=14&output=embed`;
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${VENUE.mapsQuery}`;
export const MAPS_SEARCH = `https://www.google.com/maps/search/?api=1&query=${VENUE.mapsQuery}`;

function icsDate(iso: string) {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function buildIcs(): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Suhel Khan and Nosheen //Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    `TZID:${TIMEZONE}`,
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:suhel khan-nosheen-nikah-${Date.now()}@wedding`,
    `DTSTAMP:${icsDate(new Date().toISOString())}`,
    `DTSTART;TZID=${TIMEZONE}:20270106T193000`,
    `DTEND;TZID=${TIMEZONE}:20270106T233000`,
    "SUMMARY:Nikah & Walima — Suhel Khan weds Nosheen ",
    `LOCATION:${VENUE.full}`,
    "DESCRIPTION:Nikah at 7:30 PM followed by the Grand Walima Reception at 8:30 PM.",
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Tomorrow is the Nikah!",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function googleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Nikah & Walima — Suhel Khan weds Nosheen ",
    dates: `${icsDate(WEDDING_ISO)}/${icsDate(WEDDING_END_ISO)}`,
    details:
      "Nikah at 7:30 PM followed by the Grand Walima Reception at 8:30 PM.",
    location: VENUE.full,
    ctz: TIMEZONE,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcs() {
  const blob = new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Suhel Khan-Nosheen -Wedding.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
