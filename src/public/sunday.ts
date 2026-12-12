/**
 * Sunday 13 December: Loro Parque, with viewpoints on the way there, and a drive through La Orotava,
 * the green north coast and Garachico on the way back. Written here, not in the planner.
 *
 * Drive times: OpenStreetMap routing, padded for the mountain roads (the router is optimistic on
 * hairpins). Show times: loroparque.com "Plan your visit", checked 12 Dec 2026 – the board at the
 * entrance has the final word.
 */

export type L = { lv: string; en: string };

export type StopKind = "view" | "coffee" | "park" | "town";

export interface Stop {
  /** Number on the map and in the list */
  n: number;
  kind: StopKind;
  name: string;
  lat: number;
  lng: number;
  /** "there" draws it orange, "back" turquoise, "park" is the goal */
  leg: "there" | "park" | "back";
  /** Google Maps search text */
  maps: string;
}

const ARCHIPENQUE: Stop = { n: 1, kind: "view", name: "Mirador de Archipenque", lat: 28.24047, lng: -16.83689, leg: "there", maps: "Mirador de Archipenque, Puerto de Santiago" };
const MASCA: Stop = { n: 2, kind: "view", name: "Mirador de la Aldea de Masca", lat: 28.30549, lng: -16.84013, leg: "there", maps: "Mirador de la Aldea de Masca, Masca" };
const LORO: Stop = { n: 3, kind: "park", name: "Loro Parque", lat: 28.40863, lng: -16.56432, leg: "park", maps: "Loro Parque, Puerto de la Cruz" };
const OROTAVA: Stop = { n: 4, kind: "town", name: "La Orotava", lat: 28.39061, lng: -16.52338, leg: "back", maps: "Plaza de la Constitución, La Orotava" };
const SAN_PEDRO: Stop = { n: 5, kind: "view", name: "Mirador de San Pedro", lat: 28.39576, lng: -16.59402, leg: "back", maps: "Mirador de San Pedro, Los Realejos" };
const GARACHICO: Stop = { n: 6, kind: "coffee", name: "Garachico", lat: 28.37318, lng: -16.76463, leg: "back", maps: "Plaza de la Libertad, Garachico" };

export const STOPS: Stop[] = [ARCHIPENQUE, MASCA, LORO, OROTAVA, SAN_PEDRO, GARACHICO];

export interface Link {
  label: L;
  href: string;
}

export type Step =
  | { type: "drive"; min: number; km: number; leg: "there" | "back"; via: L; note?: L }
  | {
      type: "stop";
      time: string;
      /** Map number, when the step is a place on the map */
      n?: number;
      title: L;
      text: L;
      /** For grandma and the wheelchair */
      chair?: L;
      links?: Link[];
    }
  | { type: "show"; time: string; title: L; text?: L; must?: boolean; optional?: boolean }
  | { type: "note"; time?: string; title: L; text?: L }
  /** Where PARK_STEPS go */
  | { type: "park" };

export const SUMMARY = {
  there: { min: 110, km: 66 },
  park: { from: "11:30", to: "16:00" },
  back: { min: 115, km: 77 },
  home: "19:15",
};

/** In the park, in order. Shows: orcas and dolphins are the ones we came for. */
export const PARK_STEPS: Step[] = [
  {
    type: "show",
    time: "11:55",
    optional: true,
    title: { lv: "Orkas", en: "Orcas" },
    text: {
      lv: "Ja esat iekšā līdz ~11:40, var paspēt arī šo. Ja ne – nekas, orkas vēlreiz 15:15.",
      en: "If you're inside by about 11:40, you can catch this one too. If not, no matter: orcas again at 15:15.",
    },
  },
  {
    type: "note",
    time: "12:00",
    title: { lv: "Agras pusdienas", en: "Early lunch" },
    text: {
      lv: "Restorāni strādā no 11:00 līdz 16:30. Var ņemt līdzi arī savu ēdienu, parkā ir piknika vietas.",
      en: "Restaurants are open 11:00–16:30. You can also bring your own food; there are picnic areas.",
    },
  },
  {
    type: "show",
    time: "13:00",
    must: true,
    title: { lv: "Delfīni", en: "Dolphins" },
    text: {
      lv: "Esiet pie baseina ap 12:45, lai dabūtu labas vietas. Ja nokavējat, vēl viena izrāde 16:15.",
      en: "Be there by about 12:45 for good seats. If you miss it, there's another at 16:15.",
    },
  },
  {
    type: "note",
    time: "13:20–15:00",
    title: { lv: "Pastaiga pa parku", en: "Explore the park" },
    text: {
      lv: "Pingvīni ar īstu sniegu (Planet Penguin), akvārijs ar haizivju tuneli, medūzas (AquaViva), gorillas, tīģeri, flamingo, papagaiļi un Katandra putnu mežs.",
      en: "Penguins with real snow (Planet Penguin), the aquarium with its shark tunnel, jellyfish (AquaViva), gorillas, tigers, flamingos, parrots and the Katandra Treetops aviary.",
    },
  },
  {
    type: "show",
    time: "13:45",
    optional: true,
    title: { lv: "Jūras lauvas", en: "Sea lions" },
    text: {
      lv: "Ir arī 14:45, bet tad līdz orkām paliek maz laika.",
      en: "There's one at 14:45 too, but then it's tight for the orcas.",
    },
  },
  {
    type: "show",
    time: "15:15",
    must: true,
    title: { lv: "Orkas", en: "Orcas" },
    text: {
      lv: "Pēdējā orku izrāde šajā dienā. Esiet Orca Ocean ap 15:00.",
      en: "The last orca show of the day. Be at Orca Ocean by about 15:00.",
    },
  },
  {
    type: "note",
    time: "15:35–16:00",
    title: { lv: "Suvenīri un uz mašīnu", en: "Souvenirs, back to the car" },
    text: {
      lv: "Ja gribas palikt ilgāk: delfīni vēlreiz 16:15, parks ciet 17:30. Tad viss pārējais pārbīdās par pusstundu.",
      en: "To stay longer: dolphins again at 16:15, the park closes at 17:30. Everything after moves by half an hour.",
    },
  },
];

export const STEPS: Step[] = [
  {
    type: "stop",
    time: "09:00",
    title: { lv: "Izbraucam", en: "We leave" },
    text: {
      lv: "Ne agrāk par 9:00. Līdzi: vecmāmiņas ratiņkrēsls, Loro Parque biļetes, ūdens, saules krēms un jakas – kalnos un ziemeļos ir vēsāk.",
      en: "Not before 9:00. Bring: grandma's wheelchair, the Loro Parque tickets, water, sun cream and a jacket – it's cooler in the mountains and the north.",
    },
  },
  { type: "drive", min: 5, km: 2, leg: "there", via: { lv: "uz Losgigantesas pusi (TF-454)", en: "towards Los Gigantes (TF-454)" } },
  {
    type: "stop",
    time: "09:05–09:15",
    n: 1,
    title: { lv: "Mirador de Archipenque", en: "Mirador de Archipenque" },
    text: {
      lv: "Vienkāršākā pirmā pietura: tieši no ceļa redzama osta un Losgigantesas stāvās klintis. Pietiek ar 10 minūtēm.",
      en: "The easiest first stop: the harbour and the sheer Los Gigantes cliffs, right from the road. Ten minutes is enough.",
    },
    chair: {
      lv: "Skats ir pie pašas ceļmalas, ratiņkrēslu nevajag.",
      en: "The view is right by the road; no need for the wheelchair.",
    },
    links: [{ label: { lv: "Par skatu vietu", en: "About the viewpoint" }, href: "https://www.webtenerife.com/que-visitar/miradores/mirador-archipenque/" }],
  },
  {
    type: "drive",
    min: 40,
    km: 20,
    leg: "there",
    via: { lv: "caur Santiago del Teide un garām Mirador de Cherfe (TF-82, TF-436)", en: "via Santiago del Teide and past Mirador de Cherfe (TF-82, TF-436)" },
    note: {
      lv: "Aiz Santiago del Teide ceļš ir šaurs, ar serpentīniem. Brauciet lēni un palaidiet pretimbraucējus pie paplašinājumiem.",
      en: "After Santiago del Teide the road is narrow, with hairpins. Go slowly and let oncoming cars pass at the wider spots.",
    },
  },
  {
    type: "stop",
    time: "09:55–10:20",
    n: 2,
    title: { lv: "Mirador de la Aldea de Masca", en: "Mirador de la Aldea de Masca" },
    text: {
      lv: "Skats uz Maskas ciematu: mājas uz šaura kalna izciļņa starp stāvām aizām, Teno kalni visapkārt. Pie ceļa ir dažas kafejnīcas.",
      en: "The view over Masca village: houses on a narrow ridge between sheer gorges, the Teno mountains all around. A few cafés by the road.",
    },
    chair: {
      lv: "Skats ir no ceļa malas. Lejā ciematā ved stāvi pakāpieni – paliekam augšā. Stāvvietu ir maz, tāpēc labāk būt agri.",
      en: "The view is from the roadside. Down in the village it's steep steps – we stay at the top. Parking is scarce, so earlier is better.",
    },
    links: [{ label: { lv: "Par Masku", en: "About Masca" }, href: "https://www.webtenerife.co.uk/what-see/towns-hamlets/masca.htm" }],
  },
  {
    type: "drive",
    min: 65,
    km: 44,
    leg: "there",
    via: {
      lv: "atpakaļ caur Santiago del Teide, tad pāri Erjos un caur Icod de los Vinos uz ziemeļu krastu (TF-436, TF-82, TF-5)",
      en: "back through Santiago del Teide, then over Erjos and via Icod de los Vinos to the north coast (TF-436, TF-82, TF-5)",
    },
    note: { lv: "Līdz Santiago del Teide vēl šaurs, tālāk lieli ceļi.", en: "Narrow as far as Santiago del Teide, main roads after that." },
  },
  {
    type: "stop",
    time: "~11:25",
    n: 3,
    title: { lv: "Loro Parque", en: "Loro Parque" },
    text: {
      lv: "Parka stāvvieta: €7 dienā (iepriekš rezervēt nevar). Parks atvērts 9:30–17:30.",
      en: "Park's own car park: €7 a day (can't be booked ahead). Open 9:30–17:30.",
    },
    chair: {
      lv: "Ja nevēlaties vest savējo, pie ieejas var bez maksas paņemt ratiņkrēslu – tikai drošības nauda, ko atdod, kad to nododat atpakaļ.",
      en: "If you'd rather not bring ours, wheelchairs are free at the entrance – just a deposit, returned when you hand it back.",
    },
    links: [{ label: { lv: "Parka mājaslapa", en: "Park website" }, href: "https://www.loroparque.com/en/plan-visit-loro-parque/" }],
  },
  { type: "park" },
  { type: "drive", min: 15, km: 9, leg: "back", via: { lv: "uz La Orotava (TF-5, TF-320)", en: "to La Orotava (TF-5, TF-320)" } },
  {
    type: "stop",
    time: "16:15–16:35",
    n: 4,
    title: { lv: "La Orotava: izbraucam cauri vecpilsētai", en: "La Orotava: a drive through the old town" },
    text: {
      lv: "Nekāpjam ārā – lēnām izbraucam pa vecpilsētas ielām ap Plaza de la Constitución, Iglesia de la Concepción un Casa de los Balcones ar kokgrebumu balkoniem. No laukuma skats pār ieleju uz okeānu. Šoferim: ielas ir šauras, stāvas un bruģētas, daudzas ir vienvirziena – sekojiet zīmēm, nevis tikai navigācijai.",
      en: "We stay in the car and drive slowly through the old-town streets around Plaza de la Constitución, Iglesia de la Concepción and Casa de los Balcones with its carved wooden balconies. The square looks down the valley to the ocean. For the driver: the streets are narrow, steep and cobbled, many one-way – follow the signs, not just the sat-nav.",
    },
  },
  { type: "drive", min: 15, km: 8, leg: "back", via: { lv: "uz rietumiem pa TF-5", en: "west on the TF-5" } },
  {
    type: "stop",
    time: "16:50–17:05",
    n: 5,
    title: { lv: "Mirador de San Pedro", en: "Mirador de San Pedro" },
    text: {
      lv: "Zaļā ziemeļu piekraste no augšas: palmas, banānu lauki un okeāns. Īsa pietura – ja visi noguruši, var izlaist.",
      en: "The green north coast from above: palms, banana fields and the ocean. A short stop – skip it if everyone's tired.",
    },
    chair: {
      lv: "Skats ir pie stāvvietas. Taka lejā uz Rambla de Castro ir stāva – to izlaidiet.",
      en: "The view is by the car park. The path down to Rambla de Castro is steep – skip it.",
    },
  },
  {
    type: "drive",
    min: 30,
    km: 20,
    leg: "back",
    via: { lv: "gar ziemeļu krastu caur Icod de los Vinos (TF-5, TF-42)", en: "along the north coast via Icod de los Vinos (TF-5, TF-42)" },
  },
  {
    type: "stop",
    time: "17:35–18:20",
    n: 6,
    title: { lv: "Garachico", en: "Garachico" },
    text: {
      lv: "Pastaiga pa krastmalu līdz Castillo de San Miguel un El Caletón lavas baseiniem, saulriets virs okeāna ap 18:10. Kafija vai uzkoda El Parranda – mazā kanāriešu bārā (Calle Martín de Andújar, 1) – vai pie kioska ar galdiņiem vecajā laukumā (Plaza de la Libertad). Šoferim: cortado vai barraquito sin licor (bez liķiera).",
      en: "A walk along the seafront to Castillo de San Miguel and the El Caletón lava pools, sunset over the ocean about 18:10. Coffee or a snack at El Parranda, a small Canarian bar (Calle Martín de Andújar, 1), or at the kiosk with tables on the old square (Plaza de la Libertad). For the driver: cortado, or barraquito sin licor (no liqueur).",
    },
    chair: {
      lv: "Vecpilsēta un krastmala ir līdzenas – ar ratiņkrēslu ērti.",
      en: "The old town and the seafront are flat – easy with the wheelchair.",
    },
    links: [
      { label: { lv: "El Parranda", en: "El Parranda" }, href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Cafetería Bodegón El Parranda, Garachico") },
      { label: { lv: "Kiosks laukumā", en: "Kiosk on the square" }, href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Kiosco Plaza La Libertad, Garachico") },
    ],
  },
  {
    type: "drive",
    min: 55,
    km: 40,
    leg: "back",
    via: { lv: "caur Icod de los Vinos, El Tanque un Santiago del Teide (TF-42, TF-82)", en: "via Icod de los Vinos, El Tanque and Santiago del Teide (TF-42, TF-82)" },
    note: {
      lv: "Jau tumsā pa kalnu ceļu – brauciet mierīgi.",
      en: "In the dark on the mountain road – take it easy.",
    },
  },
  {
    type: "stop",
    time: "~19:15",
    title: { lv: "Mājās", en: "Home" },
    text: { lv: "Puerto de Santiago.", en: "Puerto de Santiago." },
  },
];

const gm = (q: string) => encodeURIComponent(q);
const pt = (p: { lat: number; lng: number }) => `${p.lat},${p.lng}`;

/** Turn-by-turn in Google Maps from where you are, through the morning viewpoints, to Loro Parque */
export const navThere = () =>
  "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" +
  gm(LORO.maps) +
  "&waypoints=" +
  gm([ARCHIPENQUE, MASCA].map(pt).join("|"));

/** From Loro Parque through La Orotava, San Pedro and Garachico to the apartment */
export const navBack = (home: { lat: number; lng: number }) =>
  "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" +
  gm(pt(home)) +
  "&waypoints=" +
  gm([OROTAVA, SAN_PEDRO, GARACHICO].map(pt).join("|"));

export const stopMaps = (s: Stop) => `https://www.google.com/maps/search/?api=1&query=${gm(s.maps)}`;
