import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const FACTORY_COORDS = [26.7429986, 83.2411057];
const GOOGLE_MAPS_LINK = 'https://maps.app.goo.gl/5VnMLA8MzCnkcpBC8';

export default function LocationMap({ company }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: FACTORY_COORDS,
      zoom: 17,
      scrollWheelZoom: false,
    });

    // Google Maps street tiles rendered inside Leaflet (fills 100% at any zoom, no iframe bug)
    L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      attribution: '&copy; Google Maps',
      maxZoom: 20,
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<div style="width:30px;height:30px;border-radius:50% 50% 50% 0;background:#db2777;transform:rotate(-45deg);border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;border-radius:50%;background:#fff;"></div></div>`,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30],
    });

    const marker = L.marker(FACTORY_COORDS, { icon: pinIcon }).addTo(map);
    marker
      .bindPopup(
        `<div style="font-family:Inter,sans-serif;font-size:12px;line-height:1.45;">
          <strong style="color:#be185d;">${company?.name || 'FroozyL — Detox Foods and Beverages'}</strong><br/>
          <span>${company?.address || 'Plot No. B1-3, Sector-13, GIDA, Gorakhpur'}</span><br/>
          <a href="${GOOGLE_MAPS_LINK}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:4px;color:#db2777;font-weight:700;text-decoration:underline;">
            Open in Google Maps ↗
          </a>
        </div>`
      )
      .openPopup();

    // Clicking anywhere on the map redirects to your exact Google Maps link
    map.on('click', () => {
      window.open(GOOGLE_MAPS_LINK, '_blank', 'noopener,noreferrer');
    });

    mapRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, [company?.name, company?.address]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full z-0 cursor-pointer"
      title="Click to open in Google Maps"
      aria-label="Manufacturing Unit Location Map"
    />
  );
}
