/**
 * Cafés, restaurants and sights for the "What to see and where to eat" map. Written here, not in
 * the planner: send changes to whoever edits the code.
 * Coordinates: OpenStreetMap (nominatim.openstreetmap.org). `maps` is the Google Maps search text:
 * name plus town, so the right place comes up first.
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

/**
 * Empty for now: the family will choose what goes on the map. While it's empty the map shows only
 * the apartments and the airport, under the apartment cards. Add places here and the map gets its
 * own section again, with filter chips and a card for each place.
 * For a photo, use a Wikimedia Commons file (free to use) and credit it, e.g.
 * photo: { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/X.jpg/960px-X.jpg",
 *          page: "https://commons.wikimedia.org/wiki/File:X.jpg", by: "Author", license: "CC BY-SA 4.0" }
 */
export const PLACES: Place[] = [];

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
