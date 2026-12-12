import type { PublicTrip } from "@/lib/public-trip";
import type { Who } from "@/lib/trip-data";
import { useI18n, type I18n } from "./i18n";
import type { Home } from "./places";

export type Stay = PublicTrip["stays"][number];

export const listJoin = (xs: string[], and: string) => (xs.length < 2 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} ${and} ${xs.at(-1)}`);

export const mapsUrl = (s: Stay) =>
  s.lat != null && s.lng != null
    ? `https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`
    : s.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`
      : null;

/** Map pin text: "Ģimene" / "A un L". Both places are paid for, so no prices. */
export const pinLabel = (s: Stay, t: I18n["t"]) => t(s.who === "family" ? "pin.family" : "pin.couple");

/** Family places before couple places; otherwise the planner's order */
export const sortStays = (stays: Stay[]) => [...stays].sort((a, b) => Number(a.who === "couple") - Number(b.who === "couple"));

/** Who a place is for, short: "Family" / "Alvis and Lera"; plus the names in full */
export function useGroups(trip: PublicTrip) {
  const { t } = useI18n();
  const names = (who: string) => listJoin(trip.travellers.filter((x) => x.apt === who).map((x) => x.name), t("and"));
  const group = (who: Who) => (who === "family" ? t("group.family") : names("couple") || t("group.couple"));
  return { names, group };
}

/** The booked apartments that have a spot, as house pins for a map (family first) */
export function useHomes(trip: PublicTrip): Home[] {
  const { t } = useI18n();
  const { group } = useGroups(trip);
  return sortStays(trip.stays)
    .filter((s) => s.booked && s.lat != null && s.lng != null)
    .map((s) => ({
      id: s.id,
      lat: s.lat!,
      lng: s.lng!,
      label: pinLabel(s, t),
      name: s.name,
      who: group(s.who),
      group: s.who,
      maps: mapsUrl(s),
    }));
}
