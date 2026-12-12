import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { isTouch } from "@/lib/device";
import { gateWheelZoom, zoomKeyLabel } from "@/lib/map-zoom";
import { useI18n } from "./i18n";
import { esc, EXT, HOUSE } from "./map-html";
import type { Home } from "./places";
import { ROUTE } from "./sunday-route";
import { stopMaps, STOPS } from "./sunday";

/** Line colours: the legend in Sunday.tsx uses the same (sun-there / sun-back in styles.css) */
const THERE = "#f07c1a";
const BACK = "#14a8a5";

/**
 * Sunday's drive: the way there in orange, the way back in turquoise, the stops as numbered pins
 * (same numbers as the list), and the apartments. Tapping a pin shows its time and a Google Maps button.
 * One finger scrolls the page; two fingers move the map.
 */
export default function SundayMap({ homes, times, className }: { homes: Home[]; times: Record<number, string>; className?: string }) {
  const { t, lang } = useI18n();
  const el = useRef<HTMLDivElement>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const hintText = t("map.zoomHint", { key: zoomKeyLabel() });
  const wheel = useRef<ReturnType<typeof gateWheelZoom> | null>(null);
  const hint = useRef(hintText);
  useEffect(() => {
    hint.current = hintText;
    wheel.current?.setHint(hintText);
  }, [hintText]);

  // The map and the two roads, once
  useEffect(() => {
    if (!el.current) return;
    const map = L.map(el.current, { scrollWheelZoom: true, dragging: !isTouch(), touchZoom: true, zoomSnap: 0.25, attributionControl: false });
    L.control.attribution({ position: "bottomright", prefix: false }).addTo(map);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    // The way back goes under, wider and dashed; the way there on top, narrower. Where both use the
    // same road (Santiago del Teide – home) you still see both colours.
    L.polyline(ROUTE.back, { color: "#fff", weight: 12, opacity: 0.9, interactive: false }).addTo(map);
    L.polyline(ROUTE.back, { color: BACK, weight: 8, opacity: 0.95, dashArray: "12 9", interactive: false }).addTo(map);
    L.polyline(ROUTE.there, { color: "#fff", weight: 7, opacity: 0.9, interactive: false }).addTo(map);
    L.polyline(ROUTE.there, { color: THERE, weight: 4, opacity: 1, interactive: false }).addTo(map);
    // Room for the house pills (centred on their spot, ~90px wide) and the numbered pins
    map.fitBounds(L.latLngBounds([...ROUTE.there, ...ROUTE.back]), { padding: [44, 22], animate: false });
    layerRef.current = L.layerGroup().addTo(map);
    wheel.current = gateWheelZoom(map, hint.current);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      wheel.current?.remove();
      wheel.current = null;
      map.remove();
      layerRef.current = null;
    };
  }, []);

  const mapsButton = (href: string) =>
    `<a class="ex-pop-maps" href="${esc(href)}" target="_blank" rel="noreferrer">${esc(t("explore.maps"))} ${EXT}` +
    `<span class="sr-only"> ${esc(t("place.newTab"))}</span></a>`;
  const popup = (kind: string, name: string, href: string | null) =>
    `<div class="ex-pop"><div class="ex-pop-body"><p class="ex-pop-kind">${esc(kind)}</p><p class="ex-pop-name">${esc(name)}</p>` +
    (href ? mapsButton(href) : "") +
    `</div></div>`;
  const keyboardable = (m: L.Marker, label: string) => {
    const root = m.getElement();
    root?.setAttribute("role", "button");
    root?.setAttribute("aria-label", label);
    root?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        m.openPopup();
      }
    });
  };

  // Pins: redrawn on a language switch
  const pinsKey = JSON.stringify(homes) + "|" + lang;
  useEffect(() => {
    const g = layerRef.current;
    if (!g) return;
    g.clearLayers();
    const opts = { maxWidth: 280, minWidth: 220, className: "ex-popup", autoPanPadding: [16, 16] as [number, number] };

    for (const h of homes) {
      const icon = L.divIcon({
        className: "",
        html: `<span class="ex-home ex-home-${h.group}">${HOUSE}${esc(h.label)}</span>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
        popupAnchor: [0, -14],
      });
      const m = L.marker([h.lat, h.lng], { icon, title: h.name })
        .bindPopup(popup(`${t("explore.home")} · ${h.who}`, h.name, h.maps), opts)
        .addTo(g);
      keyboardable(m, `${h.name}, ${h.who}`);
    }

    for (const s of STOPS) {
      const icon = L.divIcon({
        className: "",
        html: `<span class="sun-pin sun-pin-${s.leg}">${s.n}</span>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      });
      const when = times[s.n] ?? "";
      const m = L.marker([s.lat, s.lng], { icon, title: s.name, zIndexOffset: 500, riseOnHover: true })
        .bindPopup(popup(`${s.n} · ${when}`, s.name, stopMaps(s)), opts)
        .addTo(g);
      keyboardable(m, `${s.n}. ${s.name}, ${when}`);
    }
    // pinsKey stands in for homes, lang and t; times only change with the language
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinsKey]);

  return <div ref={el} role="region" aria-label={t("sun.mapLabel")} className={className} />;
}
