import { Router, Request, Response } from 'express';
import fetch from 'node-fetch';

export const ExportController = Router();

ExportController.post('/pdf', async (req: Request, res: Response) => {
  // Expect { parcel, mapboxToken }
  const { parcel, mapboxToken } = req.body;
  if (!parcel || !mapboxToken) return res.status(400).json({ error: 'parcel and mapboxToken required' });

  try {
    // Build Mapbox Static API URL with polygon overlay (simplified)
    const center = parcel.center || [0,0];
    const mapUrl = `https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/geojson(${encodeURIComponent(JSON.stringify(parcel.geometry))})/${center[0]},${center[1]},14/800x600?access_token=${mapboxToken}`;
    const resp = await fetch(mapUrl);
    const imageBuffer = await resp.arrayBuffer();

    // For scaffold, return image as base64 inside a simple PDF-like response
    const base64 = Buffer.from(imageBuffer).toString('base64');
    res.json({ pdf_base64: base64, metadata: parcel.info });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});
