import { Router, Request, Response } from 'express';
import { ParcelsService } from './parcels.service';

export const ParcelsController = Router();
const service = new ParcelsService();

ParcelsController.post('/search', async (req: Request, res: Response) => {
  const filters = req.body;
  const results = await service.search(filters);
  res.json(results);
});

ParcelsController.get('/by-location', async (req: Request, res: Response) => {
  const lat = parseFloat(req.query.lat as string);
  const lng = parseFloat(req.query.lng as string);
  if (isNaN(lat) || isNaN(lng)) return res.status(400).json({ error: 'lat,lng required' });
  const result = await service.findByLocation(lat, lng);
  if (!result) return res.status(404).json({ error: 'Not found' });
  res.json(result);
});

ParcelsController.get('/:id', async (req: Request, res: Response) => {
  const id = req.params.id;
  const p = await service.findById(id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});
