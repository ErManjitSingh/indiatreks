import { festiveYear } from "@/config/season";

/**
 * Christmas and New Year fixed departures (tour packages).
 * Edit dates, trips, prices and itineraries here. Trips with "opensIn" are shut
 * in winter: they show no date and take interest instead of bookings.
 */
export const holidayBatches = [
  { id: "christmas", label: "Christmas", start: `${festiveYear - 1}-12-24` },
  { id: "new-year", label: "New Year", start: `${festiveYear - 1}-12-31` },
] as const;

export const pickupCity = "Delhi";

/** Calendar date `days` after (or before) an ISO date. */
export function addDays(iso: string, days: number) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** The group leaves the pickup city the night before the trip's first day. */
export const leaveDate = (start: string) => addDays(start, -1);

export const shortDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
export const bookingShare = 0.3;

export const inclusions = [
  "Stay in hotels or camps",
  "Breakfast and dinner",
  "AC Traveller transport",
  "Local sightseeing",
  "Trip captain",
  "Tolls, parking and taxes",
];

export const exclusions = [
  "Lunch",
  "Personal expenses",
  "Adventure sports not listed above",
  "Anything else not listed in inclusions",
];

export const roomTypes = [
  { id: "quad", label: "Quad sharing" },
  { id: "triple", label: "Triple sharing" },
  { id: "dual", label: "Dual sharing" },
] as const;

export type RoomType = (typeof roomTypes)[number]["id"];

export interface ItineraryDay {
  day: number;
  title: string;
  points: string[];
  meals?: string;
}

export interface HolidayTrip {
  slug: string;
  name: string;
  state: "Himachal Pradesh" | "Uttarakhand" | "Rajasthan";
  nights: number;
  days: number;
  prices: Record<RoomType, number>;
  image: string;
  line: string;
  /** Main stops between leaving and returning to the pickup city. */
  route: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  opensIn?: string;
}

const img = (name: string) => `/images/treks/${name}.jpg`;
const prices = (quad: number, triple: number, dual: number) => ({ quad, triple, dual });
const day = (n: number, title: string, points: string[], meals?: string): ItineraryDay => ({
  day: n,
  title,
  points,
  meals,
});
const DINNER = "Dinner";
const BOTH = "Breakfast and dinner";
const BREAKFAST = "Breakfast";

const overnightTo = (place: string) =>
  day(0, `Leave ${pickupCity} for ${place}`, [
    "Meet at the pickup point and start the overnight drive.",
    "Dinner stop on the way, paid by you.",
  ]);

const groupTrip = [
  "Trip captain with the group",
  "Bonfire and music evenings",
  "Stays and transport arranged",
];

const manaliFirstDays = [
  overnightTo("Manali"),
  day(
    1,
    "Manali sightseeing",
    [
      "Arrive in the morning, check in and freshen up.",
      "Hadimba Devi Temple, Tibetan Monastery, Club House, hot water spring, Mall Road and Old Manali cafés.",
    ],
    DINNER,
  ),
  day(
    2,
    "Atal Tunnel, Sissu and Solang Valley",
    [
      "Rohtang Pass if permits and road conditions allow.",
      "Atal Tunnel, Sissu and Solang Valley. Snow activities are paid on the spot.",
      "Back to Manali for bonfire and dinner.",
    ],
    BOTH,
  ),
];

export const holidayTrips: HolidayTrip[] = [
  {
    slug: "manali-rohtang-kasol-4-days",
    route: ["Manali", "Atal Tunnel", "Kasol", "Manikaran"],
    name: "Manali, Rohtang and Kasol",
    state: "Himachal Pradesh",
    nights: 3,
    days: 4,
    prices: prices(7499, 8499, 9499),
    image: img("mountains-1"),
    line: "An extra day to take Manali and the Parvati Valley slowly.",
    highlights: ["Atal Tunnel and Sissu", "Night at a Kasol camp", "Manikaran Sahib", ...groupTrip],
    itinerary: [
      ...manaliFirstDays,
      day(
        3,
        "Manali to Kasol",
        [
          "Check out after breakfast and drive towards Kasol.",
          "Optional water activities at Kullu, paid by you.",
          "Evening in Kasol market, then campsite with bonfire.",
        ],
        BOTH,
      ),
      day(
        4,
        "Manikaran and return",
        [
          "Visit Manikaran Sahib Gurudwara.",
          "Optional short walk to Chalal (15 to 20 minutes).",
          `Overnight drive, reaching ${pickupCity} next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "manali-sissu-kasol",
    route: ["Manali", "Sissu", "Kasol"],
    name: "Manali, Sissu and Kasol",
    state: "Himachal Pradesh",
    nights: 2,
    days: 3,
    prices: prices(6499, 7499, 8499),
    image: img("mountains-2"),
    line: "Manali, the Atal Tunnel to Sissu, then riverside Kasol.",
    highlights: ["Atal Tunnel and Sissu", "Solang Valley", "Manikaran Sahib", ...groupTrip],
    itinerary: [
      ...manaliFirstDays,
      day(
        3,
        "Kullu, Kasol and Manikaran",
        [
          "Check out after breakfast.",
          "Optional activities at Kullu, paid by you.",
          "Kasol and Manikaran Sahib, then the overnight drive back.",
          `Reach ${pickupCity} next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "jibhi-tirthan-valley",
    route: ["Jibhi", "Jalori Pass", "Tirthan"],
    name: "Jibhi and Tirthan Valley",
    state: "Himachal Pradesh",
    nights: 2,
    days: 3,
    prices: prices(7499, 8499, 9499),
    image: img("forest-1"),
    line: "Riverside stays and waterfall walks away from the crowds.",
    highlights: ["Jibhi Waterfall", "Jalori Pass walk", "Chhoie Waterfall", ...groupTrip],
    itinerary: [
      overnightTo("Jibhi"),
      day(
        1,
        "Jibhi sightseeing",
        ["Arrive, check in and rest.", "Jibhi Waterfall and the Mini Thailand pool."],
        DINNER,
      ),
      day(
        2,
        "Jalori Pass",
        [
          "Drive to Jalori Pass.",
          "Walk to Raghupur Fort or Serolsar Lake, depending on snow.",
          "Back to Jibhi for bonfire and music.",
        ],
        BOTH,
      ),
      day(
        3,
        "Tirthan Valley and return",
        [
          "Drive to Tirthan and walk to Chhoie Waterfall.",
          `Leave for ${pickupCity}, arriving next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "mcleodganj-triund",
    route: ["McLeodganj", "Triund"],
    name: "McLeodganj and Triund Trek",
    state: "Himachal Pradesh",
    nights: 2,
    days: 3,
    prices: prices(7499, 8499, 9499),
    image: img("hero"),
    line: "Cafés in McLeodganj and a climb under the Dhauladhar.",
    highlights: ["Triund camp night", "Dalai Lama Temple", "Bhagsunag Waterfall", ...groupTrip],
    itinerary: [
      overnightTo("McLeodganj"),
      day(
        1,
        "McLeodganj sightseeing",
        [
          "Arrive, check in and freshen up.",
          "St. John's Church, the Dalai Lama Temple and the market.",
        ],
        DINNER,
      ),
      day(
        2,
        "Trek to Triund",
        [
          "Trek with a guide past Bhagsunag temple and waterfall.",
          "Reach Triund by afternoon. Bonfire and camp night.",
        ],
        BOTH,
      ),
      day(
        3,
        "Trek down and return",
        [
          "Walk down to McLeodganj.",
          "Dharamshala stadium, tea garden and war memorial if time allows.",
          `Evening departure, reaching ${pickupCity} next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "kasol-kheerganga",
    route: ["Kasol", "Barshaini", "Kheerganga"],
    name: "Kasol and Kheerganga Trek",
    state: "Himachal Pradesh",
    nights: 2,
    days: 3,
    prices: prices(6499, 7499, 8499),
    image: img("forest-2"),
    line: "A forest trail that ends at natural hot springs.",
    highlights: ["Kheerganga hot spring", "Camp under the stars", "Manikaran Sahib", ...groupTrip],
    itinerary: [
      overnightTo("Kasol"),
      day(
        1,
        "Kasol",
        ["Check in to camp.", "Riverside walk to Chalal bridge and time in Kasol market."],
        DINNER,
      ),
      day(
        2,
        "Trek to Kheerganga",
        ["Drive to Barshaini and start the trek.", "Hot spring, bonfire and camp night."],
        BOTH,
      ),
      day(
        3,
        "Trek down and return",
        [
          "Sunrise, breakfast and the walk down.",
          "Manikaran Sahib Gurudwara.",
          `Leave for ${pickupCity}, arriving next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "kasol-tosh-kutla",
    route: ["Kasol", "Tosh", "Kutla"],
    name: "Kasol, Tosh and Kutla",
    state: "Himachal Pradesh",
    nights: 2,
    days: 3,
    prices: prices(7499, 8499, 9499),
    image: img("mountains-3"),
    line: "Mountain villages and long starry nights.",
    highlights: ["Tosh village stay", "Kutla waterfall walk", "Parvati Valley views", ...groupTrip],
    itinerary: [
      overnightTo("Kasol"),
      day(
        1,
        "Kasol sightseeing",
        ["Manikaran Sahib, Shiva temple, Chalal and the Parvati river.", "Kasol market and cafés."],
        DINNER,
      ),
      day(
        2,
        "Trek to Tosh",
        ["Drive to Barshaini.", "Moderate trek of about 4 to 5 km to Tosh and cottage check in."],
        BOTH,
      ),
      day(
        3,
        "Kutla and return",
        [
          "Tosh waterfall and Kutla village.",
          `Walk down and leave for ${pickupCity}, arriving next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "chopta-tungnath-chandrashila",
    route: ["Devprayag", "Chopta", "Tungnath", "Deoria Tal"],
    name: "Chopta, Tungnath and Chandrashila",
    state: "Uttarakhand",
    nights: 2,
    days: 3,
    prices: prices(6499, 7499, 8499),
    image: img("mountains-2"),
    line: "Snow trail to Tungnath and sunrise from Chandrashila.",
    highlights: ["Tungnath temple trail", "Chandrashila summit", "Deoria Tal", ...groupTrip],
    itinerary: [
      overnightTo("Chopta"),
      day(
        1,
        "To Chopta via Devprayag",
        ["Devprayag Sangam and Dhari Devi temple on the way.", "Reach Chopta by afternoon."],
        DINNER,
      ),
      day(
        2,
        "Tungnath and Chandrashila",
        ["Early start for the temple and summit, snow permitting.", "Back to Chopta by evening."],
        BOTH,
      ),
      day(
        3,
        "Deoria Tal and return",
        [
          "Walk from Sari village to Deoria Tal.",
          `Leave for ${pickupCity}, arriving next morning.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "kedarkantha-winter",
    route: ["Sankri", "Juda ka Talab", "Summit"],
    name: "Kedarkantha Trek",
    state: "Uttarakhand",
    nights: 6,
    days: 7,
    prices: prices(5499, 5999, 6499),
    image: img("india-1"),
    line: "A classic winter summit through pine forest and snow.",
    highlights: ["Summit sunrise", "Juda ka Talab camp", "Pine forest trail", ...groupTrip],
    itinerary: [
      day(1, "Travel to Sankri", ["Drive to Sankri, check in and trek briefing."]),
      day(2, "Acclimatise at Sankri", ["Short walk around the village and gear check."]),
      day(3, "Trek to Juda ka Talab", ["Forest trail to camp and a night under the stars."]),
      day(4, "Kedarkantha base", ["Climb through meadows to base camp. Early night."]),
      day(5, "Summit day", ["Pre-dawn climb for sunrise, then back to base camp."]),
      day(6, "Back to Sankri", ["Walk down, guesthouse stay and group bonfire."]),
      day(7, "Return", ["Check out and drive back."]),
    ],
  },
  {
    slug: "kanatal-tehri-lake",
    route: ["Kanatal", "Tehri Lake"],
    name: "Kanatal and Tehri Lake",
    state: "Uttarakhand",
    nights: 1,
    days: 2,
    prices: prices(6499, 7499, 8499),
    image: img("camp-1"),
    line: "Hilltop camps with a day by Tehri lake.",
    highlights: ["Zip line and Burma bridge", "Surkanda temple", "Tehri lake", ...groupTrip],
    itinerary: [
      overnightTo("Kanatal"),
      day(
        1,
        "Kanatal",
        [
          "Check in, then zip line and Burma bridge.",
          "Dhanaulti Eco Park and Surkanda temple.",
          "Bonfire, music and dinner.",
        ],
        "Breakfast, evening snacks and dinner",
      ),
      day(
        2,
        "Tehri lake and return",
        [
          "Water sports at Tehri lake, paid by you.",
          "Ganga Aarti at Rishikesh if time allows.",
          `Reach ${pickupCity} around 4 am.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "chakrata-tiger-falls",
    route: ["Chakrata", "Tiger Falls"],
    name: "Chakrata and Tiger Falls",
    state: "Uttarakhand",
    nights: 1,
    days: 2,
    prices: prices(6499, 7499, 8499),
    image: img("landscape-3"),
    line: "A quiet cantonment town and a tall forest waterfall.",
    highlights: ["Moila Top and Budher caves", "Chilmiri sunset point", "Tiger Falls", ...groupTrip],
    itinerary: [
      overnightTo("Chakrata"),
      day(
        1,
        "Moila Top",
        [
          "Check in, then walk from Lokhandi to Moila Top and Budher caves.",
          "Sunset at Chilmiri, bonfire in the evening.",
        ],
        DINNER,
      ),
      day(
        2,
        "Tiger Falls and return",
        [
          "Visit Tiger Falls, about 20 km from Chakrata.",
          `Drive back via Dehradun, reaching ${pickupCity} around 4 am.`,
        ],
        BREAKFAST,
      ),
    ],
  },
  {
    slug: "udaipur-mount-abu",
    route: ["Udaipur", "Mount Abu"],
    name: "Udaipur and Mount Abu",
    state: "Rajasthan",
    nights: 4,
    days: 5,
    prices: prices(8499, 9499, 10499),
    image: img("landscape-2"),
    line: "Lake city evenings and a hill station in the Aravallis.",
    highlights: ["Lake Pichola boat ride", "City Palace", "Dilwara temples", ...groupTrip],
    itinerary: [
      day(1, "Arrive in Udaipur", ["Check in and take an evening boat ride on Lake Pichola."]),
      day(2, "Udaipur sightseeing", ["City Palace, Saheliyon ki Bari and local markets."]),
      day(3, "Drive to Mount Abu", ["Check in and spend the evening at Nakki Lake."]),
      day(4, "Mount Abu sightseeing", ["Dilwara temples, Sunset Point and Honeymoon Point."]),
      day(5, "Return", ["Check out and travel back."]),
    ],
  },
  {
    slug: "jaisalmer-longewala",
    route: ["Jaisalmer", "Longewala"],
    name: "Jaisalmer and Longewala",
    state: "Rajasthan",
    nights: 4,
    days: 5,
    prices: prices(9499, 10499, 11499),
    image: img("landscape-1"),
    line: "Desert roads from the golden fort to the border post.",
    highlights: ["Jaisalmer Fort", "Longewala battle site", "Desert camp", ...groupTrip],
    itinerary: [
      day(1, "Arrive in Jaisalmer", ["Check in, Gadisar Lake and the local market."]),
      day(2, "Fort and havelis", ["Jaisalmer Fort, havelis and museums. Evening free."]),
      day(3, "Longewala and desert camp", ["Visit Longewala, then camel safari and camp night."]),
      day(4, "Dunes and back to town", ["Sunrise on the dunes, then return to Jaisalmer."]),
      day(5, "Return", ["Check out and travel back."]),
    ],
  },
  {
    slug: "kedarnath-yatra",
    route: ["Gaurikund", "Kedarnath"],
    name: "Kedarnath Yatra",
    state: "Uttarakhand",
    nights: 2,
    days: 3,
    prices: prices(6999, 7499, 7999),
    image: img("mountains-2"),
    line: "Darshan at Kedarnath with a guided group.",
    opensIn: "Summer 2027",
    highlights: ["Kedarnath darshan", "Guided group", "Stays and transport arranged"],
    itinerary: [
      day(1, "Travel to Gaurikund", ["Reach the base and rest for an early start."]),
      day(2, "Kedarnath darshan", ["Trek, or helicopter at extra cost if your package allows."]),
      day(3, "Return", ["Check out and travel back."]),
    ],
  },
  {
    slug: "badrinath-yatra",
    route: ["Joshimath", "Badrinath", "Mana"],
    name: "Badrinath Yatra",
    state: "Uttarakhand",
    nights: 3,
    days: 4,
    prices: prices(6999, 7999, 9499),
    image: img("mountains-1"),
    line: "A group pilgrimage to Badrinath.",
    opensIn: "Summer 2027",
    highlights: ["Badrinath darshan", "Mana village", "Stays and transport arranged"],
    itinerary: [
      day(1, "Travel to the base town", ["Reach Joshimath or nearby and rest."]),
      day(2, "Badrinath darshan", ["Early darshan, then Mana village."]),
      day(3, "Around Badrinath", ["Vasudhara Falls if time and permits allow."]),
      day(4, "Return", ["Check out and travel back."]),
    ],
  },
  {
    slug: "do-dham-yatra",
    route: ["Haridwar", "Kedarnath", "Badrinath"],
    name: "Do Dham Yatra",
    state: "Uttarakhand",
    nights: 6,
    days: 7,
    prices: prices(10999, 11499, 12499),
    image: img("mountains-3"),
    line: "Kedarnath and Badrinath in one journey.",
    opensIn: "Summer 2027",
    highlights: ["Kedarnath darshan", "Badrinath darshan", "Mana village"],
    itinerary: [
      day(1, "Haridwar or Rishikesh", ["Assemble and stay overnight."]),
      day(2, "Drive to Kedarnath region", ["Long drive to the Gaurikund side."]),
      day(3, "Kedarnath darshan", ["Trek or helicopter, then back to base."]),
      day(4, "Drive to Badrinath region", ["Check in and rest."]),
      day(5, "Badrinath darshan", ["Darshan and Mana village."]),
      day(6, "Drive back", ["Overnight in Haridwar or Rishikesh."]),
      day(7, "Return", ["Check out and travel back."]),
    ],
  },
  {
    slug: "char-dham-yatra",
    route: ["Yamunotri", "Gangotri", "Kedarnath", "Badrinath"],
    name: "Char Dham Yatra",
    state: "Uttarakhand",
    nights: 11,
    days: 12,
    prices: prices(29999, 32999, 35999),
    image: img("hero"),
    line: "Yamunotri, Gangotri, Kedarnath and Badrinath.",
    opensIn: "Summer 2027",
    highlights: ["All four dhams", "Mana village", "Stays and transport arranged"],
    itinerary: [
      day(1, "Haridwar or Rishikesh", ["Assemble, check in and briefing."]),
      day(2, "Drive to Barkot", ["Rest before Yamunotri."]),
      day(3, "Yamunotri darshan", ["Trek or jeep and back to Barkot."]),
      day(4, "Drive to Uttarkashi", ["Base for Gangotri."]),
      day(5, "Gangotri darshan", ["Return to Uttarkashi."]),
      day(6, "Drive to Guptkashi", ["Long drive towards Kedarnath."]),
      day(7, "Kedarnath darshan", ["Trek or helicopter as per package."]),
      day(8, "Drive towards Chopta", ["Overnight on the way."]),
      day(9, "Badrinath region", ["Check in and rest."]),
      day(10, "Badrinath darshan", ["Darshan and Mana village."]),
      day(11, "Drive back", ["Overnight in Haridwar or Rishikesh."]),
      day(12, "Return", ["Check out and travel back."]),
    ],
  },
];

export const getHolidayTrip = (slug: string) => holidayTrips.find((t) => t.slug === slug);

/** Bookable start dates: coming Fridays, plus any day from 20 to 31 December. */
export function departureDateOptions(today = new Date()) {
  const dates = new Set<string>();
  const cursor = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const last = Date.UTC(festiveYear, 1, 28);
  while (cursor.getTime() <= last) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    const holidayWindow =
      cursor.getUTCFullYear() === festiveYear - 1 &&
      cursor.getUTCMonth() === 11 &&
      cursor.getUTCDate() >= 20;
    if (holidayWindow || cursor.getUTCDay() === 5) dates.add(cursor.toISOString().slice(0, 10));
  }
  return [...dates];
}
