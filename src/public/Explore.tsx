import { lazy, Suspense, useRef, useState } from "react";
import { Camera, Coffee, ExternalLink, Footprints, Hand, Home as HomeIcon, MapPinned, Maximize2, Minimize2, Utensils, type LucideIcon } from "lucide-react";
import type { PublicTrip } from "@/lib/public-trip";
import { isTouch } from "@/lib/device";
import { cn } from "@/lib/cn";
import { useI18n } from "./i18n";
import { fromHome, mapsSearch, PLACES, type Home, type Place, type PlaceKind } from "./places";
import { mapsUrl, sortStays, useGroups } from "./stay-format";

const ExploreMap = lazy(() => import("./ExploreMap"));

const KINDS: PlaceKind[] = ["cafe", "food", "sight"];
const ICON: Record<PlaceKind, LucideIcon> = { cafe: Coffee, food: Utensils, sight: Camera };

/**
 * One map for the whole trip: our two apartments, and cafés, restaurants and sights, with filter
 * chips and the same places as cards. It opens on the apartments' neighbourhood; a button zooms
 * out to the whole island. Pins and cards both lead to Google Maps for photos and reviews.
 */
export function Explore({ trip }: { trip: PublicTrip }) {
  const { t } = useI18n();
  const { group } = useGroups(trip);
  const [kind, setKind] = useState<PlaceKind | "all">("all");
  const [island, setIsland] = useState(false);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);
  const mapBox = useRef<HTMLDivElement>(null);
  const homes: Home[] = sortStays(trip.stays)
    .filter((s) => s.booked && s.lat != null && s.lng != null)
    .map((s) => ({
      id: s.id,
      lat: s.lat!,
      lng: s.lng!,
      label: t(s.who === "family" ? "pin.family" : "pin.couple"),
      name: s.name,
      who: group(s.who),
      group: s.who,
      maps: mapsUrl(s),
    }));
  // Closest first within each kind
  const shown = (kind === "all" ? PLACES : PLACES.filter((p) => p.kind === kind))
    .map((p) => ({ p, m: fromHome(p, homes) }))
    .sort((a, b) => KINDS.indexOf(a.p.kind) - KINDS.indexOf(b.p.kind) || a.m - b.m);
  const airportMin = trip.stays.find((s) => s.booked && s.who === "family")?.driveMin ?? trip.stays.find((s) => s.booked)?.driveMin;
  // Sights are mostly far away: show them all. Otherwise open on the neighbourhood.
  const frame = kind === "sight" || island ? "all" : "near";

  const pick = (k: PlaceKind | "all") => {
    setKind(k);
    setIsland(false);
  };
  const showOnMap = (id: string) => {
    setFocus((f) => ({ id, n: (f?.n ?? 0) + 1 }));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    mapBox.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  // No places yet: just the map with the apartments and the airport
  const hasPlaces = PLACES.length > 0;

  const chip = (on: boolean) =>
    cn(
      "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 font-bold whitespace-nowrap",
      on ? "bg-ink text-bg" : "bg-soft hover:bg-line",
    );

  return (
    <>
      {hasPlaces && <p className="mb-5 text-xl">{t("explore.intro")}</p>}

      <div
        role="group"
        aria-label={t("explore.filter")}
        hidden={!hasPlaces}
        className="-mx-4 mb-2 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <button type="button" aria-pressed={kind === "all"} onClick={() => pick("all")} className={chip(kind === "all")}>
          {t("explore.all")}
        </button>
        {KINDS.map((k) => {
          const Icon = ICON[k];
          return (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => pick(k)} className={chip(kind === k)}>
              <span className={cn("grid h-6 w-6 place-items-center rounded-full text-white", `ex-${k}`)} aria-hidden>
                <Icon className="h-3.5 w-3.5" />
              </span>
              {t(`explore.kinds.${k}`)}
            </button>
          );
        })}
      </div>

      {homes.length > 0 && (
        <p className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
          <span className="font-bold">{t("explore.homes")}</span>
          {homes.map((h) => (
            <span key={h.id} className="inline-flex items-center gap-1.5">
              <span className={cn("grid h-5 w-5 place-items-center rounded-full", h.group === "family" ? "sw-family text-white" : "sw-couple text-ink")} aria-hidden>
                <HomeIcon className="h-3 w-3" />
              </span>
              {h.who}
            </span>
          ))}
        </p>
      )}

      <div ref={mapBox} className="relative -mx-4 h-[62svh] max-h-[34rem] min-h-[20rem] scroll-mt-24 md:mx-0">
        <Suspense fallback={<div className="h-full animate-pulse bg-soft md:rounded-[var(--radius-card)]" />}>
          <ExploreMap
            places={shown.map(({ p }) => p)}
            homes={homes}
            airportMin={airportMin}
            frame={frame}
            focus={focus}
            className="h-full border-y md:rounded-[var(--radius-card)] md:border"
          />
        </Suspense>
        {kind !== "sight" && (
          <button
            type="button"
            onClick={() => setIsland((v) => !v)}
            className="absolute top-3 right-3 z-[500] inline-flex min-h-11 items-center gap-2 rounded-full border bg-card px-4 text-base font-bold shadow"
          >
            {island ? <Minimize2 className="h-4 w-4" aria-hidden /> : <Maximize2 className="h-4 w-4" aria-hidden />}
            {island ? t("explore.near") : t("explore.island")}
          </button>
        )}
      </div>
      {isTouch() && (
        <p className="mt-2 flex items-center gap-2 text-[0.9333rem] text-muted">
          <Hand className="h-4 w-4 shrink-0" aria-hidden /> {t("stay.mapHint")}
        </p>
      )}

      <ul aria-label={t("explore.list")} hidden={!hasPlaces} className="mt-6 grid gap-4 md:grid-cols-2">
        {shown.map(({ p, m }) => (
          <li key={p.id} className="flex">
            <PlaceCard place={p} metres={m} onShow={() => showOnMap(p.id)} />
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * "ap 5 min kājām" up to half an hour's walk (streets add about a third to the straight line), else
 * "ap 12 km". Sights only get a walking time when they're really close: some are up main roads.
 */
function Distance({ metres, kind }: { metres: number; kind: PlaceKind }) {
  const { t } = useI18n();
  const walk = Math.max(1, Math.round((metres * 1.35) / 70));
  return (
    <p className="flex items-center gap-2 text-base text-muted">
      <Footprints className="h-4 w-4 shrink-0" aria-hidden />
      {walk <= (kind === "sight" ? 10 : 30) ? t("explore.walk", { n: walk }) : t("explore.km", { n: Math.max(1, Math.round(metres / 1000)) })}
    </p>
  );
}

function PlaceCard({ place: p, metres, onShow }: { place: Place; metres: number; onShow: () => void }) {
  const { t, lang } = useI18n();
  const Icon = ICON[p.kind];
  return (
    <article className="surface flex w-full flex-col overflow-hidden">
      {p.photo && <Photo photo={p.photo} />}
      <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
        <p className={cn("flex items-center gap-2 text-base font-bold", `ex-text-${p.kind}`)}>
          <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full text-white", `ex-${p.kind}`)} aria-hidden>
            <Icon className="h-4 w-4" />
          </span>
          {t(`explore.kind.${p.kind}`)}
        </p>
        <h3 className="text-2xl leading-tight font-extrabold">{p.name}</h3>
        <Distance metres={metres} kind={p.kind} />
        <p className="text-lg">{lang === "lv" ? p.note.lv : p.note.en}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <a
            href={mapsSearch(p)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-4 font-bold text-on-primary"
          >
            Google Maps <ExternalLink className="h-5 w-5" aria-hidden />
            <span className="sr-only">: {p.name} {t("place.newTab")}</span>
          </a>
          <button
            type="button"
            onClick={onShow}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-soft px-4 font-bold text-primary"
          >
            <MapPinned className="h-5 w-5" aria-hidden /> {t("explore.show")}
            <span className="sr-only">: {p.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

/** Wikimedia photo with its credit; the whole block disappears if the photo can't load */
function Photo({ photo }: { photo: NonNullable<Place["photo"]> }) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <figure className="relative">
      <img
        src={photo.src}
        alt=""
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="aspect-[16/9] w-full bg-soft object-cover"
      />
      <figcaption className="absolute right-2 bottom-2 max-w-[90%] truncate rounded-full bg-ink/70 px-2.5 py-0.5 text-xs text-white">
        <a href={photo.page} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">
          {t("explore.photo", { by: photo.by, license: photo.license })}
        </a>
      </figcaption>
    </figure>
  );
}
