// src/components/ui/Maplibre.tsx
"use client";

import React, { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

interface MapProps {
  center: [number, number];
  zoom?: number;
  className?: string;
}

export const Maplibre = ({ center, zoom = 15, className }: MapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
      center: center,
      zoom: zoom,
      scrollZoom: false, // Evita scroll accidental al navegar la landing
    });

    // Marcador personalizado (Naranja de la marca)
    new maplibregl.Marker({ color: '#FF6B00' })
      .setLngLat(center)
      .addTo(map.current);

    map.current.addControl(new maplibregl.NavigationControl(), 'bottom-right');

    return () => map.current?.remove();
  }, [center, zoom]);

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-slate-200 shadow-inner ${className}`}>
      <div ref={mapContainer} className="absolute inset-0 h-full w-full" />
    </div>
  );
};