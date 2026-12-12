import { lazy, Suspense, type ReactNode } from "react";
import { Accessibility, Binoculars, Car, Coffee, ExternalLink, Hand, Home as HomeIcon, Landmark, Navigation, Star, Ticket, type LucideIcon } from "lucide-react";
import type { PublicTrip } from "@/lib/public-trip";
import { isTouch } from "@/lib/device";
import { cn } from "@/lib/cn";
import { useI18n } from "./i18n";
import { BEACH } from "./places";
import { useHomes } from "./stay-format";
import { navBack, navThere, PARK_STEPS, STEPS, STOPS, SUMMARY, type L, type Step, type StopKind } from "./sunday";

const SundayMap = lazy(() => import("./SundayMap"));

const KIND_ICON: Record<StopKind, LucideIcon> = { view: Binoculars, coffee: Coffee, park: Ticket, town: Landmark };

/** 110 → "1 h 50 min", 25 → "25 min" */
const dur = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`);

/**
 * Sunday's day out to Loro Parque: how long each drive takes, what to do at each stop, the shows,
 * and a map with the way there and the way back. Notes for grandma's wheelchair at every stop.
 */
export function Sunday({ trip }: { trip: PublicTrip }) {
  const { t, lang } = useI18n();
  const tx = (l: L) => (lang === "lv" ? l.lv : l.en);
  const homes = useHomes(trip);
  const home = homes[0] ?? BEACH;
  // The time at each numbered stop, for the map's popups
  const times: Record<number, string> = {};
  for (const s of STEPS) if (s.type === "stop" && s.n) times[s.n] = s.time;
  const shows = PARK_STEPS.flatMap((s) => (s.type === "show" && s.must ? [`${tx(s.title)} ${s.time}`] : []));

  return (
    <>
      <p className="mb-5 text-xl">{t("sun.intro")}</p>

      <dl className="mb-5 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
        <Fact label={t("sun.there")} tone="there">
          ~{dur(SUMMARY.there.min)}
          <span className="block text-base font-normal text-muted">{SUMMARY.there.km} km</span>
        </Fact>
        <Fact label="Loro Parque" tone="park">
          {SUMMARY.park.from}–{SUMMARY.park.to}
          <span className="block text-base font-normal text-muted">{shows.join(" · ")}</span>
        </Fact>
        <Fact label={t("sun.back")} tone="back">
          ~{dur(SUMMARY.back.min)}
          <span className="block text-base font-normal text-muted">{SUMMARY.back.km} km</span>
        </Fact>
        <Fact label={t("sun.home")}>
          {t("sun.homeBy", { time: SUMMARY.home })}
          <span className="block text-base font-normal text-muted">{t("sun.leave")}</span>
        </Fact>
      </dl>

      <div className="mb-2 flex flex-wrap gap-2">
        <NavButton href={navThere()} tone="there">{t("sun.navThere")}</NavButton>
        <NavButton href={navBack(home)} tone="back">{t("sun.navBack")}</NavButton>
      </div>
      <p className="mb-5 text-base text-muted">{t("sun.navNote")}</p>

      <p className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-base">
        <span className="inline-flex items-center gap-2">
          <span className="sun-line sun-line-there" aria-hidden /> {t("sun.there")}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="sun-line sun-line-back" aria-hidden /> {t("sun.back")}
        </span>
      </p>
      <div className="relative -mx-4 h-[62svh] max-h-[34rem] min-h-[20rem] md:mx-0">
        <Suspense fallback={<div className="h-full animate-pulse bg-soft md:rounded-[var(--radius-card)]" />}>
          <SundayMap homes={homes} times={times} className="h-full border-y md:rounded-[var(--radius-card)] md:border" />
        </Suspense>
      </div>
      {isTouch() && (
        <p className="mt-2 flex items-center gap-2 text-[0.9333rem] text-muted">
          <Hand className="h-4 w-4 shrink-0" aria-hidden /> {t("stay.mapHint")}
        </p>
      )}

      <ol className="mt-8">
        {STEPS.map((s, i) => (
          <StepItem key={i} step={s} />
        ))}
      </ol>
    </>
  );
}

function Fact({ label, tone, children }: { label: string; tone?: "there" | "back" | "park"; children: ReactNode }) {
  return (
    <div className={cn("surface p-3 md:p-4", tone && `sun-fact-${tone}`)}>
      <dt className="text-base font-bold text-muted">{label}</dt>
      <dd className="font-display text-xl leading-tight font-extrabold tabular-nums md:text-2xl">{children}</dd>
    </div>
  );
}

function NavButton({ href, tone, children }: { href: string; tone: "there" | "back"; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn("inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-bold", `sun-nav-${tone}`)}
    >
      <Navigation className="h-5 w-5 shrink-0" aria-hidden />
      {children}
      <span className="sr-only"> {t("place.newTab")}</span>
    </a>
  );
}

/** A grey rail on the left joins the steps; drives sit on it in the way's colour */
function StepItem({ step: s }: { step: Step }) {
  const { t, lang } = useI18n();
  const tx = (l: L) => (lang === "lv" ? l.lv : l.en);

  if (s.type === "drive") {
    return (
      <li className={cn("sun-drive ml-4 border-l-4 py-3 pl-6", `sun-drive-${s.leg}`)}>
        <p className="flex items-center gap-2 font-bold">
          <Car className="h-5 w-5 shrink-0" aria-hidden />
          {t("sun.drive", { dur: dur(s.min), km: s.km })}
        </p>
        <p className="text-base text-muted">
          {tx(s.via)}
          {s.note && <>. {tx(s.note)}</>}
        </p>
      </li>
    );
  }

  if (s.type === "park") {
    return (
      <li className="ml-4 border-l-4 border-line py-2 pl-6">
        <div className="rounded-2xl bg-soft p-4 md:p-5">
          <h3 className="mb-3 text-2xl font-extrabold">{t("sun.inPark")}</h3>
          <ol className="space-y-3">
            {PARK_STEPS.map((p, i) => (
              <ParkItem key={i} step={p} />
            ))}
          </ol>
          <p className="mt-4 text-base text-muted">
            {t("sun.showsNote")}{" "}
            <a href="https://www.loroparque.com/en/plan-visit-loro-parque/" target="_blank" rel="noreferrer" className="underline">
              loroparque.com
              <span className="sr-only"> {t("place.newTab")}</span>
            </a>
          </p>
        </div>
      </li>
    );
  }

  if (s.type !== "stop") return null;
  const stop = s.n ? STOPS.find((x) => x.n === s.n) : undefined;
  const Icon = stop ? KIND_ICON[stop.kind] : HomeIcon;
  return (
    <li className="relative ml-4 border-l-4 border-line pb-1 pl-6">
      <span
        className={cn(
          "absolute top-0 -left-[1.15rem] grid h-8 w-8 place-items-center rounded-full font-extrabold",
          stop ? `sun-pin sun-pin-${stop.leg}` : "bg-ink text-bg",
        )}
        aria-hidden
      >
        {stop ? stop.n : <HomeIcon className="h-4 w-4" />}
      </span>
      <article className="surface p-4 md:p-5">
        <p className="flex items-center gap-2 text-base font-bold text-muted tabular-nums">
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
          {s.time}
        </p>
        <h3 className="text-2xl leading-tight font-extrabold">{tx(s.title)}</h3>
        <p className="mt-1 text-lg">{tx(s.text)}</p>
        {s.chair && (
          <p className="mt-3 flex gap-2.5 rounded-xl bg-soft p-3 text-base">
            <Accessibility className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <span>
              <span className="font-bold">{t("sun.chair")}: </span>
              {tx(s.chair)}
            </span>
          </p>
        )}
        {(s.links?.length || stop) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {stop && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.maps)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 font-bold text-on-primary"
              >
                Google Maps <ExternalLink className="h-4 w-4" aria-hidden />
                <span className="sr-only">: {stop.name} {t("place.newTab")}</span>
              </a>
            )}
            {s.links?.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-soft px-4 font-bold text-primary"
              >
                {tx(l.label)} <ExternalLink className="h-4 w-4" aria-hidden />
                <span className="sr-only"> {t("place.newTab")}</span>
              </a>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

function ParkItem({ step: p }: { step: Step }) {
  const { t, lang } = useI18n();
  const tx = (l: L) => (lang === "lv" ? l.lv : l.en);
  if (p.type !== "show" && p.type !== "note") return null;
  const show = p.type === "show";
  return (
    <li className={cn("flex gap-3 rounded-xl p-3", show && p.must ? "bg-card ring-2 ring-ink" : "bg-card")}>
      <p className="w-[4.5rem] shrink-0 font-display text-lg leading-tight font-extrabold tabular-nums md:w-24">{p.time}</p>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-2 text-lg leading-tight font-extrabold">
          {tx(p.title)}
          {show && p.must && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-sm font-bold text-bg">
              <Star className="h-3.5 w-3.5" aria-hidden /> {t("sun.must")}
            </span>
          )}
          {show && p.optional && <span className="rounded-full bg-soft px-2 py-0.5 text-sm font-bold">{t("sun.optional")}</span>}
        </p>
        {p.text && <p className="mt-1 text-base">{tx(p.text)}</p>}
      </div>
    </li>
  );
}
