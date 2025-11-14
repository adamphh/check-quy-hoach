import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import MapView from '../../components/MapView';

export default function Page() {
  return (
    <div className="h-screen w-screen">
      <MapView />
    </div>
  );
}
