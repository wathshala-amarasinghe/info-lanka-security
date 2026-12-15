"use client";

import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef, useState } from "react";

const pin = '<svg viewBox="0 0 28 36" width="28" height="36" aria-hidden="true"><path fill="currentColor" stroke="#fff" stroke-width="1.5" d="M14 1a12 12 0 0 0-12 12c0 9 12 22 12 22s12-13 12-22A12 12 0 0 0 14 1Z"/><circle cx="14" cy="13" r="4.5" fill="#fff"/></svg>';

export function InteractiveLocationMap({ latitude, longitude, zoom, label }: {
  latitude: number;
  longitude: number;
  zoom: number;
  label: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let disposed = false;
    let map: LeafletMap | undefined;

    async function initialize(target: HTMLDivElement) {
      try {
        const { divIcon, map: createMap, marker, tileLayer } = await import("leaflet");
        if (disposed) return;

        map = createMap(target, {
          center: [latitude, longitude],
          zoom,
          scrollWheelZoom: false,
        });
        map.attributionControl?.setPrefix(false);
        tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
        }).addTo(map);
        marker([latitude, longitude], {
          icon: divIcon({ className: "location-map-pin", html: pin, iconSize: [28, 36], iconAnchor: [14, 35] }),
          title: label,
          keyboard: false,
        }).addTo(map);
      } catch {
        map?.remove();
        map = undefined;
        if (!disposed) setFailed(true);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void initialize(element);
    }, { rootMargin: "160px" });
    observer.observe(element);

    return () => {
      disposed = true;
      observer.disconnect();
      map?.remove();
    };
  }, [latitude, longitude, zoom, label]);

  return (
    <div ref={container} className="location-map-canvas" role="region" aria-label={label}>
      {failed && <p className="location-map-fallback">Open the map using the link below.</p>}
    </div>
  );
}
