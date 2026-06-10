"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LMap, LayerGroup, Marker } from "leaflet";

export type MapPoint = {
  network: string;
  address: string;
  distanceKm: number;
  lat: number;
  lng: number;
};

const BRAZIL: [number, number] = [-14.235, -51.925];

function dotIcon(L: typeof import("leaflet"), label: string, on: boolean) {
  const bg = on ? "#0a0a0a" : "#facd05";
  const size = on ? 30 : 22;
  return L.divIcon({
    className: "",
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:50%;background:${bg};border:2px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.3);font-family:Anton,sans-serif;font-size:12px;color:${on ? "#facd05" : "#0a0a0a"}">${label}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export default function StoreMap({
  center,
  stores,
  active,
  onActive,
}: {
  center: { lat: number; lng: number } | null;
  stores: MapPoint[];
  active: number | null;
  onActive: (i: number | null) => void;
}) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LMap | null>(null);
  const layerRef = useRef<LayerGroup | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const LRef = useRef<typeof import("leaflet") | null>(null);

  // init once
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !elRef.current || mapRef.current) return;
      LRef.current = L;
      const map = L.map(elRef.current, {
        zoomControl: false,
        scrollWheelZoom: false,
        attributionControl: true,
      }).setView(BRAZIL, 4);
      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        { maxZoom: 19, attribution: "&copy; OpenStreetMap, &copy; CARTO" }
      ).addTo(map);
      L.control.zoom({ position: "bottomright" }).addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
      mapRef.current = map;
      // garante que o mapa ocupe o painel inteiro depois do layout
      setTimeout(() => map.invalidateSize(), 120);
      if (typeof ResizeObserver !== "undefined" && elRef.current) {
        const ro = new ResizeObserver(() => map.invalidateSize());
        ro.observe(elRef.current);
      }
      draw();
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // redraw on data change
  useEffect(() => {
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [center, stores]);

  // highlight on hover sync
  useEffect(() => {
    const L = LRef.current;
    if (!L) return;
    markersRef.current.forEach((m, i) => m.setIcon(dotIcon(L, String(i + 1), i === active)));
    if (active != null && markersRef.current[active]) {
      markersRef.current[active].openPopup();
    } else {
      mapRef.current?.closePopup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  function draw() {
    const L = LRef.current;
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!L || !map || !layer) return;
    layer.clearLayers();
    markersRef.current = [];
    map.invalidateSize();

    if (!center) {
      map.setView(BRAZIL, 4);
      return;
    }

    const youIcon = L.divIcon({
      className: "",
      html: `<span style="display:block;width:18px;height:18px;border-radius:50%;background:#facd05;border:2px solid #0a0a0a;box-shadow:0 0 0 7px rgba(250,205,5,.3)"></span>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
    });
    L.marker([center.lat, center.lng], { icon: youIcon, interactive: false }).addTo(layer);

    stores.forEach((s, i) => {
      const mk = L.marker([s.lat, s.lng], { icon: dotIcon(L, String(i + 1), false) }).addTo(layer);
      mk.bindPopup(
        `<strong style="font-family:Anton,sans-serif;text-transform:uppercase">${s.network}</strong><br>${s.address}<br><b>${s.distanceKm} km</b>`
      );
      mk.on("mouseover", () => onActive(i));
      mk.on("mouseout", () => onActive(null));
      markersRef.current.push(mk);
    });

    const all = L.featureGroup([
      L.marker([center.lat, center.lng]),
      ...markersRef.current,
    ]);
    map.fitBounds(all.getBounds().pad(0.35), { maxZoom: 15 });
  }

  return <div ref={elRef} className="h-[420px] w-full" />;
}
