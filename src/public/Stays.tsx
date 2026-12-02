import { useEffect, useRef, useState, type ReactNode } from "react";
import { Car, CircleCheck, ExternalLink, Footprints, Images, MapPin, Waves } from "lucide-react";
import type { PublicTrip } from "@/lib/public-trip";
import { cn } from "@/lib/cn";
import { PlaceCover, PlaceDialog } from "./PlaceDialog";
import { useI18n } from "./i18n";
import { mapsUrl, sortStays, useGroups, type Stay } from "./stay-format";

/**
 * Where we stay: the booked places only (TripPage filters them), one card for each group.
 * Tapping a card opens the photos and details. The places are on the map in the next section.
 */
export function Stays({ trip }: { trip: PublicTrip }) {
  const { t } = useI18n();
  const stays = sortStays(trip.stays);
  const { names, group } = useGroups(trip);
  const place = usePlaceHash(stays.length);
  return (
    <>
      <ol aria-label={t("stay.list")} className="grid gap-5 md:grid-cols-2">
        {stays.map((s, i) => (
          <li key={s.id}>
            <StayCard stay={s} who={group(s.who)} onOpen={() => place.open(i)} />
          </li>
        ))}
      </ol>
      <PlaceDialog stays={stays} index={place.index} names={names} onIndex={place.go} onClose={place.close} />
    </>
  );
}

/* ---------------- Cards ---------------- */

function StayCard({ stay: s, who, onOpen }: { stay: Stay; who: string; onOpen: () => void }) {
  const { t, tn } = useI18n();
  const maps = mapsUrl(s);
  const facts: [ReactNode, string][] = [];
  if (s.seaMin != null && s.seaMin > 0) facts.push([<Waves key="s" className="h-5 w-5" />, tn("stay.sea", s.seaMin)]);
  if (s.walkMin != null && s.walkMin > 0) facts.push([<Footprints key="w" className="h-5 w-5" />, tn("stay.walk", s.walkMin)]);
  if (s.driveMin != null && s.driveMin > 0) facts.push([<Car key="d" className="h-5 w-5" />, tn("stay.drive", s.driveMin)]);
  return (
    <article className="surface relative flex h-full flex-col overflow-hidden">
      <div className="relative shrink-0">
        <PlaceCover stay={s} className="aspect-[16/9] h-full w-full" />
        {(s.photos?.length ?? 0) > 1 && (
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-3 py-0.5 text-base font-bold text-white" aria-hidden>
            <Images className="h-4 w-4" /> {s.photos!.length}
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-2xl font-extrabold break-words">{s.name}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
            <span className="flex items-center gap-1.5 font-bold">
              <span className={cn("h-3 w-3 shrink-0 rounded-full", `sw-${s.who}`)} aria-hidden /> {who}
            </span>
            <span className="flex items-center gap-1 text-muted">
              <MapPin className="h-4 w-4" aria-hidden /> {s.area}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-good px-3 py-0.5 font-bold text-on-good">
              <CircleCheck className="h-4 w-4" aria-hidden /> {t("stay.booked")}
            </span>
          </p>
        </div>
        {facts.length > 0 && (
          <ul className="space-y-1 text-base">
            {facts.map(([icon, text]) => (
              <li key={text} className="flex items-center gap-2">
                <span className="shrink-0 text-muted" aria-hidden>
                  {icon}
                </span>
                {text}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {/* Covers the whole card, so clicking anywhere opens the details; the links sit above it */}
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 font-bold text-on-primary after:absolute after:inset-0 after:rounded-[var(--radius-card)] after:content-[''] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
          >
            <Images className="h-5 w-5" aria-hidden /> {t("stay.details")}
            <span className="sr-only">: {s.name}</span>
          </button>
          {maps && <ExtLink href={maps}>{t("stay.maps")}</ExtLink>}
          {s.url && <ExtLink href={s.url}>{t("stay.listing")}</ExtLink>}
        </div>
      </div>
    </article>
  );
}

function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="relative z-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-soft px-5 font-bold text-primary"
    >
      {children} <ExternalLink className="h-5 w-5" aria-hidden />
      <span className="sr-only">{t("place.newTab")}</span>
    </a>
  );
}

/**
 * Which place's details are open, kept in the URL as #place-2 so a link can be shared.
 * Opening adds a history entry, so the back button closes the dialog; moving between places replaces it.
 */
function usePlaceHash(count: number) {
  const read = () => {
    const m = /^#place-(\d+)$/.exec(window.location.hash);
    return m ? Number(m[1]) - 1 : null;
  };
  const [index, setIndex] = useState<number | null>(read);
  /** True when we added the history entry (false when the page was opened from a shared link) */
  const pushed = useRef(false);

  useEffect(() => {
    const onPop = () => {
      pushed.current = false;
      setIndex(read());
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const url = (i: number | null) => window.location.pathname + window.location.search + (i == null ? "" : `#place-${i + 1}`);
  const valid = index != null && index >= 0 && index < count ? index : null;

  return {
    index: valid,
    open: (i: number) => {
      if (i < 0) return;
      if (valid == null) {
        window.history.pushState(null, "", url(i));
        pushed.current = true;
      } else window.history.replaceState(null, "", url(i));
      setIndex(i);
    },
    go: (i: number) => {
      window.history.replaceState(null, "", url(i));
      setIndex(i);
    },
    close: () => {
      if (valid == null) return;
      if (pushed.current) return window.history.back(); // popstate closes it
      window.history.replaceState(null, "", url(null));
      setIndex(null);
    },
  };
}
