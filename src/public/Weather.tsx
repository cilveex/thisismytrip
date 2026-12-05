import { useEffect, useState } from "react";
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Droplets,
  Sun,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { DEPARTURE, NIGHTS } from "@/lib/trip-data";
import { cn } from "@/lib/cn";
import { useI18n, type Key } from "./i18n";

/** Playa de la Arena / Los Gigantes */
const SPOT = { lat: 28.2297, lng: -16.8409 };
const ZONE = "Atlantic/Canary";
const REFRESH_MS = 60 * 60 * 1000;

/** The trip's days, "2026-12-08" … "2026-12-15" */
const TRIP_DAYS = Array.from({ length: NIGHTS + 1 }, (_, i) => {
  const d = new Date(DEPARTURE + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + i);
  return d.toISOString().slice(0, 10);
});

interface Day {
  date: string;
  code: number;
  max: number;
  min: number;
  rain: number | null;
  wind: number;
}

/**
 * Open-Meteo: free, no key, allows calls from the browser. Forecasts reach 16 days ahead;
 * past_days keeps the trip's first days on the page while we're there.
 * Data CC BY 4.0, credited under the forecast.
 */
async function fetchForecast(signal: AbortSignal): Promise<Day[]> {
  const q = new URLSearchParams({
    latitude: String(SPOT.lat),
    longitude: String(SPOT.lng),
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max",
    timezone: ZONE,
    forecast_days: "16",
    past_days: "10",
  });
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?${q}`, { signal });
  if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
  const j = (await r.json()) as {
    daily: {
      time: string[];
      weather_code: (number | null)[];
      temperature_2m_max: (number | null)[];
      temperature_2m_min: (number | null)[];
      precipitation_probability_max: (number | null)[];
      wind_speed_10m_max: (number | null)[];
    };
  };
  const d = j.daily;
  return d.time.flatMap((date, i) => {
    const code = d.weather_code[i];
    const max = d.temperature_2m_max[i];
    const min = d.temperature_2m_min[i];
    if (code == null || max == null || min == null) return [];
    return [{ date, code, max, min, rain: d.precipitation_probability_max[i] ?? null, wind: d.wind_speed_10m_max[i] ?? 0 }];
  });
}

/** WMO weather code → icon and wording */
function look(code: number): { icon: LucideIcon; key: Key; tone: string } {
  if (code === 0) return { icon: Sun, key: "wx.clear", tone: "text-[#d98e2b]" };
  if (code <= 2) return { icon: CloudSun, key: "wx.partly", tone: "text-[#d98e2b]" };
  if (code === 3) return { icon: Cloud, key: "wx.cloudy", tone: "text-muted" };
  if (code <= 48) return { icon: CloudFog, key: "wx.fog", tone: "text-muted" };
  if (code <= 57) return { icon: CloudDrizzle, key: "wx.drizzle", tone: "text-primary" };
  if (code <= 67 || (code >= 80 && code <= 82)) return { icon: CloudRain, key: code >= 80 ? "wx.showers" : "wx.rain", tone: "text-primary" };
  if (code <= 77 || code === 85 || code === 86) return { icon: CloudSnow, key: "wx.snow", tone: "text-primary" };
  return { icon: CloudLightning, key: "wx.storm", tone: "text-primary" };
}

type State = { status: "loading" } | { status: "error" } | { status: "ok"; days: Day[]; at: Date };

/** Live forecast, fetched on open and again when the page comes back after an hour */
function useForecast() {
  const [state, setState] = useState<State>({ status: "loading" });
  useEffect(() => {
    let ctrl = new AbortController();
    let last = 0;
    const load = () => {
      ctrl.abort();
      ctrl = new AbortController();
      last = Date.now();
      fetchForecast(ctrl.signal)
        .then((days) => setState({ status: "ok", days, at: new Date() }))
        .catch((e: unknown) => {
          if ((e as Error).name !== "AbortError") setState((s) => (s.status === "ok" ? s : { status: "error" }));
        });
    };
    load();
    const onShow = () => document.visibilityState === "visible" && Date.now() - last > REFRESH_MS && load();
    document.addEventListener("visibilitychange", onShow);
    return () => {
      ctrl.abort();
      document.removeEventListener("visibilitychange", onShow);
    };
  }, []);
  return state;
}

/** Today's date where we're going, "2026-12-09" */
const todayThere = () => new Intl.DateTimeFormat("en-CA", { timeZone: ZONE }).format(new Date());

/**
 * Weather in Los Gigantes for each day of the trip: icon, highs and lows, chance of rain, wind.
 * Days further than 16 days ahead show "not yet"; after the trip the section is hidden by TripPage.
 */
export function Weather() {
  const { t, locale } = useI18n();
  const state = useForecast();
  const byDate = new Map(state.status === "ok" ? state.days.map((d) => [d.date, d]) : []);
  const today = todayThere();
  const anyMissing = state.status === "ok" && TRIP_DAYS.some((d) => !byDate.has(d));

  return (
    <>
      <p className="mb-5 text-xl">{t("wx.intro")}</p>
      {state.status === "error" && <p className="mb-4 rounded-2xl bg-soft p-4 text-lg">{t("wx.error")}</p>}
      <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:gap-3" aria-busy={state.status === "loading"}>
        {TRIP_DAYS.map((date) => {
          const d = byDate.get(date);
          const when = new Date(date + "T12:00:00Z");
          const isToday = date === today;
          const w = d && look(d.code);
          const Icon = w?.icon;
          return (
            <li
              key={date}
              className={cn("surface flex flex-col items-center gap-1 p-3 text-center md:p-4", isToday && "ring-3 ring-ink")}
            >
              <p className="text-base leading-tight font-bold">
                <span className="capitalize">
                  {isToday ? t("wx.today") : when.toLocaleDateString(locale, { timeZone: "UTC", weekday: "short" })}
                </span>
                <span className="block font-normal text-muted">
                  {when.toLocaleDateString(locale, { timeZone: "UTC", day: "numeric", month: "short" })}
                </span>
              </p>
              {d && w && Icon ? (
                <>
                  <Icon className={cn("my-1 h-11 w-11", w.tone)} aria-hidden strokeWidth={1.8} />
                  <p className="text-base leading-tight">{t(w.key)}</p>
                  <p className="font-display text-2xl leading-tight font-extrabold tabular-nums">
                    {Math.round(d.max)}°
                    <span className="text-lg font-bold text-muted"> / {Math.round(d.min)}°</span>
                  </p>
                  <p className="flex flex-col items-center text-[0.9333rem] leading-snug text-muted tabular-nums">
                    {d.rain != null && (
                      <span className="inline-flex items-center gap-1" title={t("wx.rainChance")}>
                        <Droplets className="h-4 w-4" aria-hidden />
                        <span className="sr-only">{t("wx.rainChance")}: </span>
                        {d.rain}%
                      </span>
                    )}
                    <span className={cn("inline-flex items-center gap-1", d.wind >= 30 && "font-bold text-ink")} title={t("wx.wind")}>
                      <Wind className="h-4 w-4" aria-hidden />
                      <span className="sr-only">{t("wx.wind")}: </span>
                      {Math.round(d.wind)} km/h
                    </span>
                  </p>
                </>
              ) : (
                <p className="my-auto py-4 text-base text-muted">{state.status === "loading" ? "…" : t("wx.notYet")}</p>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-base text-muted">
        {anyMissing && <>{t("wx.later")} </>}
        {state.status === "ok" && (
          <>
            {t("wx.updated", { time: state.at.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) })}{" "}
          </>
        )}
        <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline">
          {t("wx.source")}
        </a>
      </p>
    </>
  );
}
