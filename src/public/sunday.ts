/**
 * Sunday 13 December: Loro Parque, with viewpoints and coffee on the way there and the old town
 * and the green north coast on the way back. Written here, not in the planner.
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
const GARACHICO: Stop = { n: 3, kind: "coffee", name: "Garachico", lat: 28.37318, lng: -16.76463, leg: "there", maps: "Plaza de la Libertad, Garachico" };
const LORO: Stop = { n: 4, kind: "park", name: "Loro Parque", lat: 28.40863, lng: -16.56432, leg: "park", maps: "Loro Parque, Puerto de la Cruz" };
const OROTAVA: Stop = { n: 5, kind: "town", name: "La Orotava", lat: 28.39061, lng: -16.52338, leg: "back", maps: "Plaza de la Constitución, La Orotava" };
const SAN_PEDRO: Stop = { n: 6, kind: "view", name: "Mirador de San Pedro", lat: 28.39576, lng: -16.59402, leg: "back", maps: "Mirador de San Pedro, Los Realejos" };

export const STOPS: Stop[] = [ARCHIPENQUE, MASCA, GARACHICO, LORO, OROTAVA, SAN_PEDRO];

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
  there: { min: 130, km: 73 },
  park: { from: "12:20", to: "16:00" },
  back: { min: 95, km: 64 },
  home: "18:40",
};

/** In the park, in order. Shows: orcas and dolphins are the ones we came for. */
export const PARK_STEPS: Step[] = [
  {
    type: "note",
    time: "12:30",
    title: { lv: "Iekšā parkā – uzreiz uz delfīniem", en: "Inside – straight to the dolphins" },
    text: {
      lv: "Pusdienas pēc izrādes: restorāni strādā līdz 16:30. Var ņemt līdzi arī savu ēdienu, parkā ir piknika vietas.",
      en: "Lunch after the show: restaurants are open until 16:30. You can also bring your own food; there are picnic areas.",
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
    title: { lv: "Pusdienas un pastaiga pa parku", en: "Lunch and explore the park" },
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
      lv: "Pēdējā orku izrāde šajā dienā (uz 11:55 nepaspējam). Esiet Orca Ocean ap 15:00.",
      en: "The last orca show of the day (we can't make 11:55). Be at Orca Ocean by about 15:00.",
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
    min: 50,
    km: 26,
    leg: "there",
    via: {
      lv: "tālāk uz ziemeļiem pāri Cruz de Hilda pārejai, caur El Palmar un Buenavista del Norte, tad gar krastu uz Garachico (TF-436, TF-42)",
      en: "on north over the Cruz de Hilda pass, through El Palmar and Buenavista del Norte, then along the coast to Garachico (TF-436, TF-42)",
    },
    note: { lv: "Līdz El Palmar vēl šaurs un līkumains, tālāk vieglāk.", en: "Narrow and winding as far as El Palmar, easier after that." },
  },
  {
    type: "stop",
    time: "11:10–11:45",
    n: 3,
    title: { lv: "Garachico: kafija", en: "Garachico: coffee" },
    text: {
      lv: "Kafija El Parranda – mazā kanāriešu bārā (Calle Martín de Andújar, 1). Ja gribas galdiņu pašā vecajā laukumā, blakus ir Kiosco Plaza La Libertad. Šoferim: cortado vai barraquito sin licor (bez liķiera). Ja ir vēl 10 minūtes, aizejiet no laukuma līdz Castillo de San Miguel un paskatieties uz El Caletón lavas baseiniem no krastmalas.",
      en: "Coffee at El Parranda, a small Canarian bar (Calle Martín de Andújar, 1). For a table right on the old square, Kiosco Plaza La Libertad is next door. For the driver: cortado, or barraquito sin licor (no liqueur). With 10 minutes more, walk from the square to Castillo de San Miguel and look at the El Caletón lava pools from the seafront.",
    },
    chair: {
      lv: "Vecpilsēta un krastmala ir līdzenas – ar ratiņkrēslu ērti. Kioskam laukumā ir galdiņi ārā.",
      en: "The old town and the seafront are flat – easy with the wheelchair. The kiosk on the square has outdoor tables.",
    },
    links: [
      { label: { lv: "El Parranda", en: "El Parranda" }, href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Cafetería Bodegón El Parranda, Garachico") },
      { label: { lv: "Kiosks laukumā", en: "Kiosk on the square" }, href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Kiosco Plaza La Libertad, Garachico") },
    ],
  },
  {
    type: "drive",
    min: 35,
    km: 25,
    leg: "there",
    via: { lv: "gar ziemeļu krastu caur Icod de los Vinos (TF-42, TF-5)", en: "along the north coast via Icod de los Vinos (TF-42, TF-5)" },
  },
  {
    type: "stop",
    time: "~12:20",
    n: 4,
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
    time: "16:15–17:00",
    n: 5,
    title: { lv: "La Orotava: vecpilsēta", en: "La Orotava: old town" },
    text: {
      lv: "Plaza de la Constitución ar skatu pār ieleju uz okeānu, Iglesia de la Concepción un Casa de los Balcones ar kokgrebumu balkoniem.",
      en: "Plaza de la Constitución with its view down the valley to the ocean, Iglesia de la Concepción, and Casa de los Balcones with its carved wooden balconies.",
    },
    chair: {
      lv: "Ielas ir stāvas un bruģētas. Ar ratiņkrēslu ērtāk palikt pie Plaza de la Constitución (skats un soliņi), kamēr pārējie aiziet lejā līdz Casa de los Balcones (~5 min).",
      en: "The streets are steep and cobbled. With the wheelchair, it's easier to stay at Plaza de la Constitución (view and benches) while the others walk down to Casa de los Balcones (~5 min).",
    },
  },
  { type: "drive", min: 15, km: 8, leg: "back", via: { lv: "uz rietumiem pa TF-5", en: "west on the TF-5" } },
  {
    type: "stop",
    time: "17:15–17:35",
    n: 6,
    title: { lv: "Mirador de San Pedro", en: "Mirador de San Pedro" },
    text: {
      lv: "Zaļā ziemeļu piekraste no augšas: palmas, banānu lauki un okeāns. Ja visi ir noguruši, šo var izlaist – tad mājās ap 18:15.",
      en: "The green north coast from above: palms, banana fields and the ocean. If everyone's tired, skip it – home by about 18:15.",
    },
    chair: {
      lv: "Skats ir pie stāvvietas. Taka lejā uz Rambla de Castro ir stāva – to izlaidiet.",
      en: "The view is by the car park. The path down to Rambla de Castro is steep – skip it.",
    },
  },
  {
    type: "drive",
    min: 65,
    km: 47,
    leg: "back",
    via: { lv: "caur Icod de los Vinos, El Tanque un Santiago del Teide (TF-82)", en: "via Icod de los Vinos, El Tanque and Santiago del Teide (TF-82)" },
    note: {
      lv: "Saule riet ap 18:10, pēdējā pusstunda būs krēslā pa kalnu ceļu – brauciet mierīgi.",
      en: "Sunset is about 18:10; the last half hour is dusk on the mountain road – take it easy.",
    },
  },
  {
    type: "stop",
    time: "~18:40",
    title: { lv: "Mājās", en: "Home" },
    text: { lv: "Puerto de Santiago.", en: "Puerto de Santiago." },
  },
];

const gm = (q: string) => encodeURIComponent(q);
const pt = (p: { lat: number; lng: number }) => `${p.lat},${p.lng}`;

/** Turn-by-turn in Google Maps from where you are, through the morning stops, to Loro Parque */
export const navThere = () =>
  "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" +
  gm(LORO.maps) +
  "&waypoints=" +
  gm([ARCHIPENQUE, MASCA, GARACHICO].map(pt).join("|"));

/** From Loro Parque through La Orotava and San Pedro to the apartment */
export const navBack = (home: { lat: number; lng: number }) =>
  "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" +
  gm(pt(home)) +
  "&waypoints=" +
  gm([OROTAVA, SAN_PEDRO].map(pt).join("|"));

export const stopMaps = (s: Stop) => `https://www.google.com/maps/search/?api=1&query=${gm(s.maps)}`;
