'use client';
import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

export default function MapView() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const map = new mapboxgl.Map({
      container: ref.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [106.660172, 10.762622],
      zoom: 12
    });

    map.on('click', async (e) => {
      const lng = e.lngLat.lng;
      const lat = e.lngLat.lat;
      try {
        const resp = await fetch(`/api/proxy/parcels/by-location?lng=${lng}&lat=${lat}`);
      } catch (err) {
        console.error(err);
      }
    });

    return () => map.remove();
  }, []);

  return <div ref={ref} style={{ width: '100%', height: '100%' }} />;
}
