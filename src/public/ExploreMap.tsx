import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { isTouch } from "@/lib/device";
import { gateWheelZoom, zoomKeyLabel } from "@/lib/map-zoom";
import { AIRPORT } from "@/lib/trip-data";
import { useI18n } from "./i18n";
import { BEACH, isNear, mapsSearch, type Home, type Place, type PlaceKind } from "./places";

/** Lucide icons (coffee, utensils, camera, house), inlined because Leaflet markers take an HTML string */
const svg = (body: string, size = 17) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const KIND_ICON: Record<PlaceKind, string> = {
  cafe: svg('<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>'),
  food: svg('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'),
  sight: svg('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>'),
};
const HOUSE = svg('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', 15);
const PLANE = svg('<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>', 22);
const AIRPORT_MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Aeropuerto de Tenerife Sur");
const EXT = svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3"/>');

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One map for everything: the two apartments as labelled house pins, and round icon pins for
 * cafés, restaurants and sights. Tapping a pin opens a popup with the photo, a short note and a
 * Google Maps button. Tenerife South airport is always on the map, with the drive time when known.
 * `frame` "near" opens on the apartments' neighbourhood, "all" on every pin and the airport.
 * One finger scrolls the page; two fingers move the map.
 * `focus` opens one place's popup and centres it; bump `n` to do it again for the same place.
 */
export default function ExploreMap({
  places,
  homes,
  airportMin,
  frame,
  focus,
  className,
}: {
  places: Place[];
  homes: Home[];
  /** Drive from the apartments to the airport, minutes */
  airportMin?: number;
  frame: "near" | "all";
  focus: { id: string; n: number } | null;
  className?: string;
}) {
  const { t, tn, lang } = useI18n();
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
    map.setView([BEACH.lat, BEACH.lng], 15);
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

  /** A popup's Google Maps button */
  const mapsButton = (href: string) =>
    `<a class="ex-pop-maps" href="${esc(href)}" target="_blank" rel="noreferrer">${esc(t("explore.maps"))} ${EXT}` +
    `<span class="sr-only"> ${esc(t("place.newTab"))}</span></a>`;

  /** Keyboard: Enter or Space opens the popup, like a tap */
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

  // Pins: redrawn when the filter or the language changes
  const pinsKey = places.map((p) => p.id).join() + "|" + JSON.stringify(homes) + "|" + airportMin + "|" + lang;
  useEffect(() => {
    const g = layerRef.current;
    if (!g) return;
    g.clearLayers();
    markers.current.clear();

    const airportName = `${t("map.airport")} (${AIRPORT.code})`;
    const plane = L.divIcon({ className: "", html: `<div class="pin pin-tfs">${PLANE}</div>`, iconSize: [40, 40], iconAnchor: [20, 20], popupAnchor: [0, -18] });
    const ap = L.marker([AIRPORT.lat, AIRPORT.lng], { icon: plane, title: airportName, zIndexOffset: -100 })
      .bindTooltip(esc(t("map.airport")), { permanent: true, direction: "bottom", offset: [0, 18], className: "tip-airport" })
      .bindPopup(
        `<div class="ex-pop"><div class="ex-pop-body"><p class="ex-pop-name">${esc(airportName)}</p>` +
          (airportMin ? `<p class="ex-pop-note">${esc(tn("stay.drive", airportMin))}</p>` : "") +
          mapsButton(AIRPORT_MAPS) +
          `</div></div>`,
        { maxWidth: 280, minWidth: 240, className: "ex-popup", autoPanPadding: [16, 16] },
      )
      .addTo(g);
    keyboardable(ap, airportName);

    for (const h of homes) {
      const icon = L.divIcon({
        className: "",
        html: `<span class="ex-home ex-home-${h.group}">${HOUSE}${esc(h.label)}</span>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
        popupAnchor: [0, -14],
      });
      const html =
        `<div class="ex-pop"><div class="ex-pop-body">` +
        `<p class="ex-pop-kind">${esc(t("explore.home"))} · ${esc(h.who)}</p>` +
        `<p class="ex-pop-name">${esc(h.name)}</p>` +
        (h.maps ? mapsButton(h.maps) : "") +
        `</div></div>`;
      const m = L.marker([h.lat, h.lng], { icon, title: h.name, zIndexOffset: 1000 })
        .bindPopup(html, { maxWidth: 280, minWidth: 240, className: "ex-popup", autoPanPadding: [16, 16] })
        .addTo(g);
      keyboardable(m, `${h.name}, ${h.who}`);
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
        mapsButton(mapsSearch(p)) +
        `</div></div>`;
      const m = L.marker([p.lat, p.lng], { icon, title: p.name, riseOnHover: true })
        .bindPopup(html, { maxWidth: 280, minWidth: 240, className: "ex-popup", autoPanPadding: [16, 16] })
        .addTo(g);
      keyboardable(m, `${p.name}, ${t(`explore.kind.${p.kind}`)}`);
      markers.current.set(p.id, m);
    }
    // pinsKey stands in for places, homes, lang and t
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinsKey]);

  // Framing: the neighbourhood, or everything shown. Only when the filter or the frame changes,
  // not on a language switch.
  const frameKey = places.map((p) => p.id).join() + "|" + homes.map((h) => `${h.lat},${h.lng}`).join() + "|" + frame;
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const near = places.filter((p) => isNear(p, homes));
    const shown = frame === "near" && near.length ? near : places;
    const spots = [...shown, ...homes, ...(frame === "all" ? [AIRPORT] : [])].map((x) => L.latLng(x.lat, x.lng));
    if (!spots.length) return;
    // More room on top for the "Whole island" button, and below for the airport's label
    map.fitBounds(L.latLngBounds(spots), { paddingTopLeft: [40, 72], paddingBottomRight: [40, 48], maxZoom: 16, animate: !reducedMotion() });
    // frameKey stands in for places, homes and frame
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameKey]);

  // "Show on map" from the list
  useEffect(() => {
    const map = mapRef.current;
    const m = focus && markers.current.get(focus.id);
    if (!map || !m) return;
    map.setView(m.getLatLng(), Math.max(map.getZoom(), 16), { animate: !reducedMotion() });
    m.openPopup();
  }, [focus]);

  return <div ref={el} role="region" aria-label={t("explore.mapLabel")} className={className} />;
}
