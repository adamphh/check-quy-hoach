'use client';
import React from 'react';

export default function ParcelInfoPanel({ parcel }: { parcel?: any }) {
  if (!parcel) return <div className="p-4">Click a parcel</div>;
  return (
    <div className="p-4 bg-white shadow">
      <h3>Parcel info</h3>
      <div>Area: {parcel.info?.area}</div>
      <div>Land type: {parcel.info?.land_type}</div>
    </div>
  );
}
