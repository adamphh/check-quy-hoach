import React from 'react';

interface Props { params: { id: string } }

export default function ParcelPage({ params }: Props) {
  return (
    <div>
      <h1>Parcel {params.id}</h1>
      <p>Parcel detail UI goes here.</p>
    </div>
  );
}
