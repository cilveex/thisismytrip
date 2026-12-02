/**
 * Cafés, restaurants and sights for the "What to see and where to eat" map. Written here, not in
 * the planner: send changes to whoever edits the code.
 *
 * Coordinates from OpenStreetMap (Nominatim), December 2026. Ratings were Tripadvisor's at the same
 * time. Photos from Wikimedia Commons, shown with their author and licence.
 * `maps` is the Google Maps search text: name plus town, so the right place comes up first.
 */
import type { Who } from "@/lib/trip-data";

export type PlaceKind = "cafe" | "food" | "sight";

export interface Place {
  id: string;
  kind: PlaceKind;
  name: string;
  lat: number;
  lng: number;
  maps: string;
  note: { lv: string; en: string };
  photo?: { src: string; page: string; by: string; license: string };
}

const commons = (file: string, by: string, license: string) => ({
  src: `https://upload.wikimedia.org/wikipedia/commons/thumb/${file}/960px-${file.split("/").pop()}`,
  page: `https://commons.wikimedia.org/wiki/File:${file.split("/").pop()}`,
  by,
  license,
});

export const PLACES: Place[] = [
  /* ---- Cafés ---- */
  {
    id: "black-sand-gelato",
    kind: "cafe",
    name: "Black Sand Gelato & Lounge",
    // Calle el Lajial 14; OpenStreetMap only has the street, so the pin is approximate
    lat: 28.2319,
    lng: -16.8406,
    maps: "Black Sand Gelato & Lounge, Playa de la Arena",
    note: {
      lv: "Itāļu saldējums un kafija. Labākā saldumu vieta Playa de la Arena pēc Tripadvisor, 4,5★.",
      en: "Italian ice cream and coffee. Tripadvisor's top dessert spot in Playa de la Arena, 4.5★.",
    },
  },
  {
    id: "casa-del-gelato",
    kind: "cafe",
    name: "La Casa del Gelato",
    // Avenida Marítima, Seguro de Sol centre; pin is approximate
    lat: 28.23057,
    lng: -16.84047,
    maps: "La Casa del Gelato, Puerto de Santiago",
    note: {
      lv: "Saldējums uz promenādes pie pludmales.",
      en: "Ice cream on the promenade by the beach.",
    },
  },
  {
    id: "the-view",
    kind: "cafe",
    name: "The View",
    lat: 28.22535,
    lng: -16.83836,
    maps: "The View, Calle Pájaro Canario, Playa de la Arena",
    note: {
      lv: "Brokastis un brančs ar skatu uz jūru. Iesaka granolas bļodu.",
      en: "Breakfast and brunch with a sea view. Reviewers recommend the granola bowl.",
    },
  },
  {
    id: "tea-house",
    kind: "cafe",
    name: "The Tea House and Bar",
    lat: 28.24421,
    lng: -16.83995,
    maps: "The Tea House and Bar, Los Gigantes",
    note: {
      lv: "Skonsi ar ievārījumu un krējumu, liela tēju izvēle. Tripadvisor 4,8★.",
      en: "Scones with jam and cream, lots of teas. 4.8★ on Tripadvisor.",
    },
  },
  {
    id: "macaronesia",
    kind: "cafe",
    name: "Macaronesia Coffee Shop Bakery",
    lat: 28.23933,
    lng: -16.84081,
    maps: "Macaronesia Coffee Shop Bakery, Puerto de Santiago",
    note: {
      lv: "Maiznīca un kafejnīca: kūkas, deserti un sviestmaizes.",
      en: "Bakery and café: cakes, desserts and sandwiches.",
    },
  },
  {
    id: "huggin-a-mug",
    kind: "cafe",
    name: "Huggin A Mug",
    lat: 28.2439,
    lng: -16.84104,
    maps: "Huggin a Mug, Los Gigantes",
    note: {
      lv: "Brokastis, kafija un smūtiji. Tripadvisor 4,9★.",
      en: "Breakfast, coffee and smoothies. 4.9★ on Tripadvisor.",
    },
  },
  {
    id: "cappuccino-maria",
    kind: "cafe",
    name: "Cappuccino Maria",
    lat: 28.23851,
    lng: -16.84503,
    maps: "Cappuccino Maria, Puerto de Santiago",
    note: {
      lv: "Plaša ēdienkarte un garšīgi smūtiji.",
      en: "Big menu and good smoothies.",
    },
  },

  /* ---- Restaurants ---- */
  {
    id: "poggetto",
    kind: "food",
    name: "Poggetto Ristorante Italiano",
    // Avenida Marítima 22, a few doors from Pancho; pin is approximate
    lat: 28.2302,
    lng: -16.84075,
    maps: "Poggetto Ristorante Italiano, Avenida Marítima 22, Puerto de Santiago",
    note: {
      lv: "Ģimenes itāļu restorāns ar skatu uz jūru. Viens no labākajiem Puerto de Santiago, 4,9★. Labs variants arī bērniem.",
      en: "Family-run Italian with a sea view. One of the best in Puerto de Santiago, 4.9★. Easy with kids too.",
    },
  },
  {
    id: "pancho",
    kind: "food",
    name: "Pancho",
    lat: 28.2305,
    lng: -16.84083,
    maps: "Restaurante Pancho, Avenida Marítima 26, Puerto de Santiago",
    note: {
      lv: "Zivis un jūras veltes pie pašas jūras, laba vīnu izvēle. Vakarā labāk rezervēt.",
      en: "Fish and seafood right by the sea, good wines. Book for dinner.",
    },
  },
  {
    id: "casa-pepe",
    kind: "food",
    name: "Casa Pepe",
    lat: 28.23023,
    lng: -16.84032,
    maps: "Casa Pepe, Avenida Marítima, Puerto de Santiago",
    note: {
      lv: "Spāņu virtuve, slavena ar paelju.",
      en: "Spanish food, known for its paella.",
    },
  },
  {
    id: "delhi-darbar",
    kind: "food",
    name: "Delhi Darbar",
    lat: 28.23467,
    lng: -16.84126,
    maps: "Delhi Darbar, Avenida Marítima, Puerto de Santiago",
    note: {
      lv: "Indiešu restorāns, ļoti uzslavēti kariji.",
      en: "Indian restaurant with highly praised curries.",
    },
  },
  {
    id: "kv-bar",
    kind: "food",
    name: "KV Bar Gourmet",
    // On Calle Poblado Marinero by the marina; OpenStreetMap doesn't have the restaurant itself
    lat: 28.24601,
    lng: -16.84168,
    maps: "KV Bar Gourmet, Los Gigantes",
    note: {
      lv: "Pie jahtu ostas. Visbiežāk ieteiktā vieta īpašām vakariņām.",
      en: "At the marina. The most recommended place for a special dinner.",
    },
  },
  {
    id: "el-ancla",
    kind: "food",
    name: "El Ancla",
    // Same street as KV Bar Gourmet
    lat: 28.24648,
    lng: -16.84205,
    maps: "Restaurante El Ancla, Los Gigantes",
    note: {
      lv: "Jūras veltes pie jahtu ostas.",
      en: "Seafood at the marina.",
    },
  },
  {
    id: "cielo-y-mar",
    kind: "food",
    name: "Cielo y Mar",
    lat: 28.2359,
    lng: -16.8425,
    maps: "Cielo y Mar, Puerto de Santiago",
    note: {
      lv: "Zivis un skats uz jūru. 4,6★, ap 1700 atsauksmju.",
      en: "Fish and sea views. 4.6★, about 1,700 reviews.",
    },
  },
  {
    id: "el-meson",
    kind: "food",
    name: "El Mesón",
    lat: 28.23927,
    lng: -16.84162,
    maps: "El Mesón, Avenida Quinto Centenario 54, Puerto de Santiago",
    note: {
      lv: "Iecienīts restorāns Puerto de Santiago. 4,7★, ap 1200 atsauksmju.",
      en: "A Puerto de Santiago favourite. 4.7★, about 1,200 reviews.",
    },
  },
  {
    id: "la-pergola",
    kind: "food",
    name: "La Pérgola",
    lat: 28.23837,
    lng: -16.84504,
    maps: "La Pérgola, Marblanco, Puerto de Santiago",
    note: {
      lv: "Tradicionāli Kanāriju ēdieni, īpaši slavena ar zivīm.",
      en: "Traditional Canarian food, known for its fish.",
    },
  },

  /* ---- Sights ---- */
  {
    id: "siam-park",
    kind: "sight",
    name: "Siam Park",
    lat: 28.07221,
    lng: -16.72567,
    maps: "Siam Park, Adeje",
    note: {
      lv: "Ūdens atrakciju parks, bieži saukts par labāko pasaulē. Viļņu baseins ar smilšu pludmali, kur atpūsties. Atvērts 10:00–17:00. Atrakcija Jungle Snake slēgta līdz 20. decembrim. Ar mašīnu ap 40 min.",
      en: "Water park, often named the world's best. A wave pool with a sandy beach for resting. Open 10:00–17:00. The Jungle Snake ride is closed until 20 December. About 40 min by car.",
    },
    photo: commons("4/4c/Siam_Park%2C_Costa_Adeje%2C_Tenerife_01.jpg", "Fry72", "CC BY-SA 4.0"),
  },
  {
    id: "loro-parque",
    kind: "sight",
    name: "Loro Parque",
    lat: 28.40863,
    lng: -16.56432,
    maps: "Loro Parque, Puerto de la Cruz",
    note: {
      lv: "Zooloģiskais dārzs ar pingvīniem, delfīniem un papagaiļiem. 44 € katram. Ar mašīnu ap 1 h 10 min.",
      en: "Zoo with penguins, dolphins and parrots. €44 per person. About 1 h 10 min by car.",
    },
    photo: commons("e/eb/King_penguins_at_Loro_Parque_2.jpg", "AnatolyPm", "CC BY-SA 4.0"),
  },
  {
    id: "boat-trips",
    kind: "sight",
    name: "Los Gigantes boat trips",
    lat: 28.24742,
    lng: -16.84247,
    maps: "Puerto Los Gigantes",
    note: {
      lv: "Laivas atiet no jahtu ostas: klintis, delfīni un bieži arī vaļi. Izvēlieties mierīgu katamarānu vai burulaivu un pajautājiet, kā uzkāpt uz klāja.",
      en: "Boats leave from the marina: cliffs, dolphins and often whales. Choose a calm catamaran or sailing boat and ask how you get on board.",
    },
    photo: commons("4/46/Acantilados_de_Los_Gigantes_2024.jpg", "Tuxyso", "CC BY-SA 4.0"),
  },
  {
    id: "playa-arena",
    kind: "sight",
    name: "Playa de la Arena",
    lat: 28.22965,
    lng: -16.8409,
    maps: "Playa de la Arena, Puerto de Santiago",
    note: {
      lv: "Melno smilšu pludmale ar promenādi, netālu no dzīvokļiem.",
      en: "Black sand beach with a promenade, close to the apartments.",
    },
    photo: commons("3/33/Playa_de_la_Arena_%28Santiago_del_Teide%29_P1580245.jpg", "G.Lanting", "CC BY 4.0"),
  },
  {
    id: "archipenque",
    kind: "sight",
    name: "Mirador de Archipenque",
    lat: 28.24046,
    lng: -16.83689,
    maps: "Mirador de Archipenque",
    note: {
      lv: "Skatu punkts uz Los Gigantes klintīm. Ar mašīnu var piebraukt pavisam klāt.",
      en: "Viewpoint over the Los Gigantes cliffs. You can drive right up to it.",
    },
    photo: commons("4/45/Mirador_de_Archipenque.jpg", "Karmelo26", "CC0"),
  },
  {
    id: "teide-cable-car",
    kind: "sight",
    name: "Teleférico del Teide",
    lat: 28.25455,
    lng: -16.62602,
    maps: "Teleférico del Teide",
    note: {
      lv: "Trošu vagoniņš uz Teides kalnu. Ap 42 € pieaugušajam, 21 € bērnam (3–13 g.). Augšā ir 3550 m augstums: ja kādam ir sirds vai elpošanas problēmas, vispirms pajautājiet ārstam. Ar mašīnu ap 1 h.",
      en: "Cable car up Mount Teide. About €42 per adult, €21 per child (3–13). The top is 3,550 m high: ask a doctor first if someone has heart or breathing problems. About 1 h by car.",
    },
    photo: commons("3/33/Tel%C3%A9ferico_del_Teide_01.jpg", "H. Zell", "CC BY-SA 3.0"),
  },
  {
    id: "drago",
    kind: "sight",
    name: "Drago Milenario",
    lat: 28.36664,
    lng: -16.72219,
    maps: "Drago Milenario, Icod de los Vinos",
    note: {
      lv: "Senais pūķkoks Icod de los Vinos pilsētā. Pa ceļam uz Garachico.",
      en: "The ancient dragon tree in Icod de los Vinos. On the way to Garachico.",
    },
    photo: commons("e/e7/Parque_del_Drago_-_Drago_de_Icod_de_los_Vinos_01.jpg", "H. Zell", "CC BY-SA 3.0"),
  },
  {
    id: "garachico",
    kind: "sight",
    name: "Garachico",
    lat: 28.37404,
    lng: -16.76582,
    maps: "El Caletón, Garachico",
    note: {
      lv: "Veca pilsētiņa ar dabīgiem klinšu baseiniem. Ar mašīnu ap 1 h, var apvienot ar Loro Parque.",
      en: "Old town with natural rock pools. About 1 h by car; can be combined with Loro Parque.",
    },
    photo: commons(
      "d/d9/Piscinas_naturales%2C_Garachico%2C_Tenerife%2C_Espa%C3%B1a%2C_2012-12-13%2C_DD_01.jpg",
      "Diego Delso",
      "CC BY-SA 3.0",
    ),
  },
];

/** Straight-line distance in metres */
export function metres(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const x = (b.lng - a.lng) * r * Math.cos(((a.lat + b.lat) / 2) * r);
  const y = (b.lat - a.lat) * r;
  return Math.hypot(x, y) * 6_371_000;
}

/** Where we stay, when the apartments have no spot on the map */
export const BEACH = { lat: 28.22965, lng: -16.8409 };

/** Within this of the apartments counts as "nearby": the map opens on these */
export const NEAR_M = 2500;

/** "Nearby": within NEAR_M of an apartment (of the beach when no apartment has a spot) */
export const isNear = (p: { lat: number; lng: number }, homes: { lat: number; lng: number }[]) =>
  (homes.length ? homes : [BEACH]).some((h) => metres(h, p) <= NEAR_M);

/** Metres to the closest apartment (to the beach when no apartment has a spot) */
export const fromHome = (p: { lat: number; lng: number }, homes: { lat: number; lng: number }[]) =>
  Math.min(...(homes.length ? homes : [BEACH]).map((h) => metres(h, p)));

/** An apartment on the map */
export interface Home {
  id: string;
  lat: number;
  lng: number;
  /** On the pin: "Ģimene" / "A un L" */
  label: string;
  /** In the popup: the place's name and who stays there */
  name: string;
  who: string;
  group: Who;
  maps: string | null;
}

export const mapsSearch = (p: Place) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.maps)}`;
