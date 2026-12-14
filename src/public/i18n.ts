import { createContext, useContext } from "react";

export type Lang = "lv" | "en";

/**
 * All interface text for the public page. English is complete; Latvian falls back to English
 * key by key until it's filled in. Plurals: `key_one` / `key_other` (+ `key_zero` for Latvian).
 * Placeholders: {name}.
 */
const en = {
  "skip": "Skip to content",
  "nav.label": "Sections",
  "nav.flights": "Flights",
  "nav.stay": "Stay",
  "nav.days": "Days",
  "nav.weather": "Weather",
  "nav.explore": "See & eat",
  "nav.sunday": "Sunday",
  "nav.budget": "Costs",
  "nav.info": "Good to know",
  "lang.label": "Language",

  "status.loading": "Loading…",
  "status.error": "Couldn't load the trip. Check your internet connection and try again.",
  "status.empty": "The trip details will appear here soon.",

  "hero.kicker": "Our family trip",
  "hero.title": "Tenerife",
  "hero.days_one": "{n} day to go",
  "hero.days_other": "{n} days to go",
  "hero.today": "We fly today!",
  "hero.during": "We're in Tenerife!",
  "hero.after": "Welcome home!",
  "hero.people_one": "{n} person",
  "hero.people_other": "{n} people",
  "hero.nights_one": "{n} night",
  "hero.nights_other": "{n} nights",

  "flights.title": "Flights",
  "nav.why": "Why here",
  "why.title": "Why here",
  "area.photos": "Photos of the area",
  "area.cover": "Los Gigantes and Puerto de Santiago, photo {i} of {n}: {alt}",
  "area.thumbs": "Photo thumbnails",
  "area.open": "Open photo {i} of {n}: {alt}",
  "area.counter": "{i} / {n}",
  "area.close": "Close photos",
  "area.prev": "Previous photo",
  "area.next": "Next photo",
  "pass.flight": "Flight",
  "pass.date": "Date",
  "pass.route": "{from} to {to}",
  "lug.title": "Luggage",
  "lug.perPerson": "For each person",
  "lug.personal": "1 personal item",
  "lug.cabin": "1 cabin bag",
  "lug.size": "{size} cm",
  "lug.weight": "Total combined weight: {kg} kg",
  "lug.tip": "Weigh your bags at home before you leave",
  "flights.tzNote": "Tenerife is 2 hours behind Riga: when it's 12:00 in Riga, it's 10:00 in Tenerife.",
  "flights.there": "There",
  "flights.back": "Back",
  "flights.meetAt": "Meet at {airport} airport",
  "meet.RIX": "Meet at Riga airport",
  "meet.TFS": "Meet at Tenerife South airport",
  "meet.TFN": "Meet at Tenerife North airport",
  "flights.leave": "Leave the apartment",
  "flights.leaveWhy": "Alvis drops everyone at the airport, then fills up the car and returns it.",
  "flights.departs": "Departs",
  "flights.lands": "Lands",
  "flights.landsIn": "Lands in {airport}",
  "landsIn.RIX": "Lands in Riga",
  "landsIn.TFS": "Lands in Tenerife",
  "landsIn.TFN": "Lands in Tenerife",
  "flights.otherFlights": "On a different flight",
  "flights.notYet": "The times will appear here once the flights are booked.",
  "flights.addCal": "Add to calendar",
  "flights.calHint": "Downloads a calendar file with both flights and the meeting times.",
  "tz.RIX": "Riga time",
  "tz.TFS": "Tenerife time",
  "tz.TFN": "Tenerife time",
  "tz.other": "local time",
  "airport.RIX": "Riga",
  "airport.TFS": "Tenerife South",
  "airport.TFN": "Tenerife North",
  "cal.flight": "Flight {from} → {to}",
  "calMeet.TFS": "Meet at Tenerife airport",
  "calMeet.TFN": "Meet at Tenerife airport",
  "cal.leave": "Leave the apartment for the airport",
  "cal.file": "tenerife-flights.ics",

  "stay.title": "Where we stay",
  "stay.none": "We'll add the places here soon.",
  "stay.booked": "Booked",
  "stay.who": "Staying here",
  "stay.address": "Address",
  "stay.maps": "Open in Google Maps",
  "stay.listing": "See the listing",
  "stay.walk_one": "{n} minute walk to the other apartment",
  "stay.walk_other": "{n} minute walk to the other apartment",
  "stay.mapHint": "Use two fingers to move the map.",
  "stay.drive_one": "About {n} minute drive from the airport",
  "stay.drive_other": "About {n} minute drive from the airport",
  "stay.details": "Photos and details",
  "stay.noPhotos": "No photos yet",
  "stay.sea_one": "{n} minute walk to the sea",
  "stay.sea_other": "{n} minute walk to the sea",
  "stay.bedrooms_one": "{n} bedroom",
  "stay.bedrooms_other": "{n} bedrooms",
  "stay.sleeps_one": "Sleeps {n} person",
  "stay.sleeps_other": "Sleeps {n} people",
  "stay.floor": "Floor / lift: {v}",
  "stay.list": "Places",
  "group.family": "Family",
  "group.couple": "Couple",
  "pin.family": "Family",
  "pin.couple": "A & L",
  "group.people_one": "{n} person",
  "group.people_other": "{n} people",



  "map.airport": "Tenerife South airport",
  "map.showAirport": "Show airport",
  "map.placesOnly": "Back to the places",
  "map.toAirport": "Airport {n} min",
  "map.toAirportShort": "Airport",
  "map.zoomHint": "Hold {key} and scroll to zoom",

  "place.counter": "{i} of {n}",
  "place.prev": "Previous place",
  "place.next": "Next place",
  "place.close": "Close",
  "place.photoPrev": "Previous photo",
  "place.photoNext": "Next photo",
  "place.photo": "{name}, photo {i} of {n}",
  "place.openBooking": "Open on Booking",
  "place.openAirbnb": "Open on Airbnb",
  "place.newTab": "(opens in a new tab)",
  "place.note": "Notes",
  "place.where": "Where it is",
  "place.mapLabel": "Map of {name} and the airport",

  "wx.title": "Weather in Los Gigantes",
  "wx.intro": "Live forecast for every day of our trip. It updates by itself.",
  "wx.today": "Today",
  "wx.clear": "Sunny",
  "wx.partly": "Sun and clouds",
  "wx.cloudy": "Cloudy",
  "wx.fog": "Fog",
  "wx.drizzle": "Light drizzle",
  "wx.rain": "Rain",
  "wx.showers": "Showers",
  "wx.snow": "Snow",
  "wx.storm": "Thunderstorm",
  "wx.rainChance": "Chance of rain",
  "wx.wind": "Wind",
  "wx.notYet": "No forecast yet",
  "wx.later": "Forecasts reach 16 days ahead, so the last days fill in closer to the trip.",
  "wx.updated": "Updated {time}.",
  "wx.source": "Weather: Open-Meteo.com",
  "wx.error": "Couldn't load the forecast right now. Check your internet connection and open the page again.",
  "days.title": "Day by day",
  "days.travel": "Travel day",

  "explore.title": "What to see and where to eat",
  "explore.intro": "Our apartments, cafés and restaurants nearby, and places worth a trip, all on one map. Tap a pin or press Google Maps to see photos, reviews and the way there.",
  "explore.filter": "Show",
  "explore.all": "All",
  "explore.kinds.cafe": "Cafés",
  "explore.kinds.food": "Restaurants",
  "explore.kinds.sight": "Sights",
  "explore.kind.cafe": "Café",
  "explore.kind.food": "Restaurant",
  "explore.kind.sight": "Sight",
  "explore.maps": "Open in Google Maps",
  "sun.title": "Sunday: Loro Parque",
  "sun.intro": "Sunday 13 December. In the morning via the viewpoints at Los Gigantes and Masca; on the way back La Orotava's old town, then the motorway through Santa Cruz and round the south of the island.",
  "sun.there": "Way there",
  "sun.back": "Way back",
  "sun.home": "Home",
  "sun.homeBy": "by ~{time}",
  "sun.leave": "We leave at 9:00",
  "sun.drive": "~{dur} drive · {km} km",
  "sun.navThere": "Directions there",
  "sun.navBack": "Directions back",
  "sun.navNote": "Opens Google Maps with every stop, starting from where you are.",
  "sun.mapLabel": "Map of Sunday's drive",
  "sun.inPark": "Inside Loro Parque",
  "sun.must": "Must see",
  "sun.optional": "If you like",
  "sun.chair": "Grandma and the wheelchair",
  "sun.showsNote": "Show times from the park's website, checked on 12 December. Check the board at the entrance too:",
  "explore.show": "Show on map",
  "explore.photo": "Photo: {by}, {license}",
  "explore.mapLabel": "Map of cafés, restaurants and sights",
  "explore.list": "Cafés, restaurants and sights",
  "explore.homes": "Our apartments:",
  "explore.home": "We stay here",
  "explore.island": "Whole island",
  "explore.near": "Back to our area",
  "explore.walk": "about {n} min walk from the apartments",
  "explore.km": "about {n} km from the apartments",

  "budget.title": "Costs",
  "cost.car": "Car rental",
  "cost.carDates": "8–15 December",
  "cost.carAlt": "Škoda Kodiaq, 7 seats",
  "cost.carPhoto": "Škoda Kodiaq, like ours. Photo: {by}, {license}",
  "cost.loro": "Loro Parque",
  "cost.perPerson": "per person",

  "info.title": "Good to know",

  "footer.planner": "Planner",
  "footer.updated": "Updated {date}",
  "and": "and",
} as const;

export type Key = keyof typeof en;

/**
 * Latvian. Written for older readers: plain words, polite plural "jūs" forms where we address
 * the reader, and Latvian grammar handled by whole phrases rather than gluing words together.
 * Missing keys would show the English text.
 *
 * Plurals: Latvian uses the "_one" form for numbers ending in 1 except 11 (1, 21, 31 diena)
 * and "_other" for everything else (2, 10, 11, 66 dienas).
 */
const lv: Partial<Record<Key, string>> = {
  "skip": "Pāriet uz saturu",
  "nav.label": "Sadaļas",
  "nav.flights": "Lidojumi",
  "nav.stay": "Kur dzīvosim",
  "nav.days": "Dienas",
  "nav.weather": "Laiks",
  "nav.explore": "Ko redzēt",
  "nav.sunday": "Svētdiena",
  "nav.budget": "Izmaksas",
  "nav.info": "Der zināt",
  "lang.label": "Valoda",

  "status.loading": "Ielādē…",
  "status.error": "Neizdevās ielādēt ceļojuma informāciju. Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.",
  "status.empty": "Ceļojuma informācija šeit parādīsies pavisam drīz.",

  "hero.kicker": "Mūsu ģimenes ceļojums",
  "hero.title": "Tenerife",
  "hero.days_one": "Vēl {n} diena",
  "hero.days_other": "Vēl {n} dienas",
  "hero.today": "Šodien lidojam!",
  "hero.during": "Esam Tenerifē!",
  "hero.after": "Esam atpakaļ mājās!",
  "hero.people_one": "{n} cilvēks",
  "hero.people_other": "{n} cilvēki",
  "hero.nights_one": "{n} nakts",
  "hero.nights_other": "{n} naktis",

  "flights.title": "Lidojumi",
  "nav.why": "Kāpēc šeit",
  "why.title": "Kāpēc tieši šeit",
  "area.photos": "Apkārtnes fotogrāfijas",
  "area.cover": "Los Gigantes un Puerto de Santiago, {i}. fotogrāfija no {n}: {alt}",
  "area.thumbs": "Fotogrāfiju miniatūras",
  "area.open": "Atvērt {i}. fotogrāfiju no {n}: {alt}",
  "area.counter": "{i} / {n}",
  "area.close": "Aizvērt fotogrāfijas",
  "area.prev": "Iepriekšējā fotogrāfija",
  "area.next": "Nākamā fotogrāfija",
  "pass.flight": "Reiss",
  "pass.date": "Datums",
  "pass.route": "{from} – {to}",
  "lug.title": "Bagāža",
  "lug.perPerson": "Katram cilvēkam",
  "lug.personal": "1 personīgā manta",
  "lug.cabin": "1 rokas bagāža",
  "lug.size": "{size} cm",
  "lug.weight": "Kopējais svars kopā: {kg} kg",
  "lug.tip": "Nosveriet somas mājās pirms izbraukšanas",
  "flights.tzNote": "Tenerifē ir 2 stundas mazāk nekā Rīgā: kad Rīgā ir 12:00, Tenerifē ir 10:00.",
  "flights.there": "Turp",
  "flights.back": "Atpakaļ",
  "flights.meetAt": "Tikšanās lidostā {airport}",
  "meet.RIX": "Tikšanās Rīgas lidostā",
  "meet.TFS": "Tikšanās lidostā",
  "meet.TFN": "Tikšanās lidostā",
  "flights.leave": "Izbraucam no dzīvokļa",
  "flights.leaveWhy": "Alvis visus aizved uz lidostu, tad uzpilda mašīnu un nodod to atpakaļ.",
  "flights.departs": "Izlidošana",
  "flights.lands": "Nolaišanās",
  "flights.landsIn": "Nolaišanās: {airport}",
  "landsIn.RIX": "Nolaišanās Rīgā",
  "landsIn.TFS": "Nolaišanās Tenerifē",
  "landsIn.TFN": "Nolaišanās Tenerifē",
  "flights.otherFlights": "Ar citu reisu",
  "flights.notYet": "Laiki šeit parādīsies, kad biļetes būs nopirktas.",
  "flights.addCal": "Pievienot kalendāram",
  "flights.calHint": "Lejupielādē kalendāra failu ar abiem lidojumiem un tikšanās laikiem.",
  "tz.RIX": "Rīgas laiks",
  "tz.TFS": "Tenerifes laiks",
  "tz.TFN": "Tenerifes laiks",
  "tz.other": "vietējais laiks",
  "airport.RIX": "Rīga",
  "airport.TFS": "Tenerife (dienvidi)",
  "airport.TFN": "Tenerife (ziemeļi)",
  "cal.flight": "Lidojums {from} → {to}",
  "calMeet.TFS": "Tikšanās Tenerifes lidostā",
  "calMeet.TFN": "Tikšanās Tenerifes lidostā",
  "cal.leave": "Izbraucam no dzīvokļa uz lidostu",
  "cal.file": "tenerife-lidojumi.ics",

  "stay.title": "Kur dzīvosim",
  "stay.none": "Naktsmītnes šeit pievienosim drīzumā.",
  "stay.booked": "Rezervēts",
  "stay.who": "Šeit dzīvos",
  "stay.address": "Adrese",
  "stay.maps": "Atvērt Google Maps",
  "stay.listing": "Skatīt sludinājumu",
  "stay.walk_one": "{n} minūtes gājiens līdz otram dzīvoklim",
  "stay.walk_other": "{n} minūšu gājiens līdz otram dzīvoklim",
  "stay.mapHint": "Lai pārvietotu karti, izmantojiet divus pirkstus.",
  "stay.drive_one": "Apmēram {n} minūtes brauciens no lidostas",
  "stay.drive_other": "Apmēram {n} minūšu brauciens no lidostas",
  "stay.details": "Foto un informācija",
  "stay.noPhotos": "Fotogrāfiju vēl nav",
  "stay.sea_one": "{n} minūtes gājiens līdz jūrai",
  "stay.sea_other": "{n} minūšu gājiens līdz jūrai",
  "stay.bedrooms_one": "{n} guļamistaba",
  "stay.bedrooms_other": "{n} guļamistabas",
  "stay.sleeps_one": "Vieta {n} cilvēkam",
  "stay.sleeps_other": "Vietas {n} cilvēkiem",
  "stay.floor": "Stāvs / lifts: {v}",
  "stay.list": "Vietas",
  "group.family": "Ģimene",
  "group.couple": "Pāris",
  "pin.family": "Ģimene",
  "pin.couple": "A un L",
  "group.people_one": "{n} cilvēks",
  "group.people_other": "{n} cilvēki",



  "map.airport": "Tenerifes Dienvidu lidosta",
  "map.showAirport": "Rādīt lidostu",
  "map.placesOnly": "Atpakaļ pie vietām",
  "map.toAirport": "Lidosta {n} min",
  "map.toAirportShort": "Lidosta",
  "map.zoomHint": "Lai tuvinātu, turiet {key} un ritiniet",

  "place.counter": "{i} no {n}",
  "place.prev": "Iepriekšējā vieta",
  "place.next": "Nākamā vieta",
  "place.close": "Aizvērt",
  "place.photoPrev": "Iepriekšējā fotogrāfija",
  "place.photoNext": "Nākamā fotogrāfija",
  "place.photo": "{name}, {i}. fotogrāfija no {n}",
  "place.openBooking": "Atvērt Booking.com",
  "place.openAirbnb": "Atvērt Airbnb",
  "place.newTab": "(atveras jaunā cilnē)",
  "place.note": "Piezīmes",
  "place.where": "Kur tas atrodas",
  "place.mapLabel": "Karte: {name} un lidosta",

  "wx.title": "Laiks Los Gigantes",
  "wx.intro": "Laika prognoze katrai mūsu ceļojuma dienai. Tā atjaunojas pati.",
  "wx.today": "Šodien",
  "wx.clear": "Saulains",
  "wx.partly": "Saule un mākoņi",
  "wx.cloudy": "Mākoņains",
  "wx.fog": "Migla",
  "wx.drizzle": "Neliela smidzināšana",
  "wx.rain": "Lietus",
  "wx.showers": "Lietusgāzes",
  "wx.snow": "Sniegs",
  "wx.storm": "Pērkona negaiss",
  "wx.rainChance": "Lietus iespēja",
  "wx.wind": "Vējš",
  "wx.notYet": "Prognozes vēl nav",
  "wx.later": "Prognoze ir 16 dienas uz priekšu, tāpēc pēdējās dienas parādīsies tuvāk ceļojumam.",
  "wx.updated": "Atjaunots {time}.",
  "wx.source": "Laika dati: Open-Meteo.com",
  "wx.error": "Pašlaik neizdevās ielādēt prognozi. Pārbaudiet interneta savienojumu un atveriet lapu vēlreiz.",
  "days.title": "Pa dienām",
  "days.travel": "Lidojuma diena",

  "explore.title": "Ko redzēt un kur paēst",
  "explore.intro": "Mūsu dzīvokļi, tuvākās kafejnīcas un restorāni un vietas, kuras vērts apmeklēt, – visi vienā kartē. Pieskarieties punktam kartē vai spiediet „Google Maps”, lai redzētu fotogrāfijas, atsauksmes un ceļu līdz turienei.",
  "explore.filter": "Rādīt",
  "explore.all": "Visi",
  "explore.kinds.cafe": "Kafejnīcas",
  "explore.kinds.food": "Restorāni",
  "explore.kinds.sight": "Apskates vietas",
  "explore.kind.cafe": "Kafejnīca",
  "explore.kind.food": "Restorāns",
  "explore.kind.sight": "Apskates vieta",
  "explore.maps": "Atvērt Google Maps",
  "sun.title": "Svētdien: Loro Parque",
  "sun.intro": "Svētdiena, 13. decembris. No rīta caur skatu vietām pie Losgigantesas un Maskas; atpakaļceļā La Orotava vecpilsēta, tad pa automaģistrāli caur Santa Cruz un apkārt salas dienvidiem.",
  "sun.there": "Uz turieni",
  "sun.back": "Atpakaļ",
  "sun.home": "Mājās",
  "sun.homeBy": "ap {time}",
  "sun.leave": "Izbraucam 9:00",
  "sun.drive": "~{dur} brauciens · {km} km",
  "sun.navThere": "Maršruts uz turieni",
  "sun.navBack": "Maršruts atpakaļ",
  "sun.navNote": "Atver Google Maps ar visām pieturām, sākot no vietas, kur esat.",
  "sun.mapLabel": "Svētdienas brauciena karte",
  "sun.inPark": "Loro Parque iekšā",
  "sun.must": "Obligāti",
  "sun.optional": "Ja gribas",
  "sun.chair": "Vecmāmiņai ar ratiņkrēslu",
  "sun.showsNote": "Izrāžu laiki no parka mājaslapas, pārbaudīti 12. decembrī. Paskatieties arī tāfeli pie ieejas:",
  "explore.show": "Rādīt kartē",
  "explore.photo": "Foto: {by}, {license}",
  "explore.mapLabel": "Karte ar kafejnīcām, restorāniem un apskates vietām",
  "explore.list": "Kafejnīcas, restorāni un apskates vietas",
  "explore.homes": "Mūsu dzīvokļi:",
  "explore.home": "Šeit dzīvosim",
  "explore.island": "Visa sala",
  "explore.near": "Atpakaļ uz mūsu apkārtni",
  "explore.walk": "ap {n} min kājām no dzīvokļiem",
  "explore.km": "ap {n} km no dzīvokļiem",

  "budget.title": "Izmaksas",
  "cost.car": "Mašīnas noma",
  "cost.carDates": "8.–15. decembris",
  "cost.carAlt": "Škoda Kodiaq, 7 vietas",
  "cost.carPhoto": "Škoda Kodiaq, tāda pati kā mūsējā. Foto: {by}, {license}",
  "cost.loro": "Loro Parque",
  "cost.perPerson": "katram",

  "info.title": "Der zināt",

  "footer.planner": "Plānotājs",
  "footer.updated": "Atjaunināts: {date}",
  "and": "un",
};

const dict: Record<Lang, Partial<Record<Key, string>>> = { en, lv };

export const LOCALE: Record<Lang, string> = { lv: "lv-LV", en: "en-GB" };

function plural(lang: Lang, n: number): "zero" | "one" | "other" {
  if (lang === "lv") {
    if (n === 0) return "zero";
    return n % 10 === 1 && n % 100 !== 11 ? "one" : "other";
  }
  return n === 1 ? "one" : "other";
}

function fill(s: string, vars?: Record<string, string | number>) {
  return vars ? s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m)) : s;
}

export function translate(lang: Lang, key: Key, vars?: Record<string, string | number>) {
  return fill(dict[lang][key] ?? en[key], vars);
}

/** Plural-aware: pass the base key without the suffix, e.g. tn("hero.days", 5). */
export function translatePlural(lang: Lang, base: string, n: number, vars?: Record<string, string | number>) {
  const form = plural(lang, n);
  const keys = [`${base}_${form}`, `${base}_other`] as Key[];
  const k = keys.find((x) => dict[lang][x] ?? en[x as Key]) ?? keys[1]!;
  return translate(lang, k, { n, ...vars });
}

export interface I18n {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: Key, vars?: Record<string, string | number>) => string;
  tn: (base: string, n: number, vars?: Record<string, string | number>) => string;
  locale: string;
}

export const I18nCtx = createContext<I18n | null>(null);

export function useI18n() {
  const c = useContext(I18nCtx);
  if (!c) throw new Error("useI18n outside I18nProvider");
  return c;
}

/** For keys built at runtime, e.g. `tz.${airport}` */
export const isKey = (k: string): k is Key => k in en;
