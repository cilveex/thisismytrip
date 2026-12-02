import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { isTouch } from "@/lib/device";
import { gateWheelZoom, zoomKeyLabel } from "@/lib/map-zoom";
import type { Who } from "@/lib/trip-data";
import { useI18n } from "./i18n";
import { mapsSearch, type Place, type PlaceKind } from "./places";

/** Lucide icons (coffee, utensils, camera), inlined because Leaflet markers take an HTML string */
const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const KIND_ICON: Record<PlaceKind, string> = {
  cafe: svg('<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>'),
  food: svg('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'),
  sight: svg('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'),
};
const EXT = svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/>');

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export interface Home {
  id: string;
  lat: number;
  lng: number;
  label: string;
  group: Who;
}

/**
 * Round icon pins for cafés, restaurants and sights, plus the two apartments as small labels.
 * Tapping a pin opens a popup with the photo, a short note and a Google Maps button.
 * One finger scrolls the page; two fingers move the map (as on the apartments map).
 * `focus` opens one place's popup and centres it; bump `n` to do it again for the same place.
 */
export default function ExploreMap({
  places,
  homes,
  focus,
  className,
}: {
  places: Place[];
  homes: Home[];
  focus: { id: string; n: number } | null;
  className?: string;
}) {
  const { t, lang } = useI18n();
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markers = useRef(new Map<string, L.Marker>());
  const hintText = t("map.zoomHint", { key: zoomKeyLabel() });
  const wheel = useRef<ReturnType<typeof gateWheelZoom> | null>(null);
  const hint = useRef(hintText);
  useEffect(() => {
    hint.current = hintText;
    wheel.current?.setHint(hintText);
  }, [hintText]);

  // The map, once
  useEffect(() => {
    if (!el.current) return;
    const map = L.map(el.current, {
      scrollWheelZoom: true,
      dragging: !isTouch(),
      touchZoom: true,
      zoomSnap: 0.5,
      attributionControl: false,
    });
    map.setView([28.24, -16.84], 12);
    L.control.attribution({ position: "bottomright", prefix: false }).addTo(map);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    mapRef.current = map;
    layerRef.current = L.layerGroup().addTo(map);
    wheel.current = gateWheelZoom(map, hint.current);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      wheel.current?.remove();
      wheel.current = null;
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  // Pins: redrawn when the filter or the language changes, then framed
  const placesKey = places.map((p) => p.id).join() + "|" + JSON.stringify(homes) + "|" + lang;
  useEffect(() => {
    const map = mapRef.current;
    const g = layerRef.current;
    if (!map || !g) return;
    g.clearLayers();
    markers.current.clear();

    for (const h of homes) {
      const icon = L.divIcon({
        className: "",
        html: `<span class="ex-home ex-home-${h.group}">${esc(h.label)}</span>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });
      L.marker([h.lat, h.lng], { icon, keyboard: false, interactive: false, zIndexOffset: -50 }).addTo(g);
    }

    for (const p of places) {
      const icon = L.divIcon({
        className: "",
        html: `<span class="ex-pin ex-${p.kind}">${KIND_ICON[p.kind]}</span>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -16],
      });
      const note = lang === "lv" ? p.note.lv : p.note.en;
      const photo = p.photo
        ? `<img class="ex-pop-img" src="${esc(p.photo.src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.nextElementSibling.remove();this.remove()">` +
          `<a class="ex-pop-credit" href="${esc(p.photo.page)}" target="_blank" rel="noreferrer">${esc(t("explore.photo", { by: p.photo.by, license: p.photo.license }))}</a>`
        : "";
      const html =
        `<div class="ex-pop">${photo}<div class="ex-pop-body">` +
        `<p class="ex-pop-kind ex-text-${p.kind}">${esc(t(`explore.kind.${p.kind}`))}</p>` +
        `<p class="ex-pop-name">${esc(p.name)}</p><p class="ex-pop-note">${esc(note)}</p>` +
        `<a class="ex-pop-maps" href="${esc(mapsSearch(p))}" target="_blank" rel="noreferrer">${esc(t("explore.maps"))} ${EXT}` +
        `<span class="sr-only"> ${esc(t("place.newTab"))}</span></a></div></div>`;
      const m = L.marker([p.lat, p.lng], { icon, title: p.name, alt: p.name, riseOnHover: true })
        .bindPopup(html, { maxWidth: 280, minWidth: 240, className: "ex-popup", autoPanPadding: [16, 16] })
        .addTo(g);
      const root = m.getElement();
      root?.setAttribute("role", "button");
      root?.setAttribute("aria-label", `${p.name}, ${t(`explore.kind.${p.kind}`)}`);
      root?.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          m.openPopup();
        }
      });
      markers.current.set(p.id, m);
    }

    const spots = [...places, ...homes].map((x) => L.latLng(x.lat, x.lng));
    if (spots.length)
      map.fitBounds(L.latLngBounds(spots), { padding: [36, 36], maxZoom: 15, animate: !reducedMotion() });
    // placesKey stands in for places, homes, lang and t
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placesKey]);

  // "Show on map" from the list
  useEffect(() => {
    const map = mapRef.current;
    const m = focus && markers.current.get(focus.id);
    if (!map || !m) return;
    map.setView(m.getLatLng(), Math.max(map.getZoom(), 15), { animate: !reducedMotion() });
    m.openPopup();
  }, [focus]);

  return <div ref={el} role="region" aria-label={t("explore.mapLabel")} className={className} />;
}
