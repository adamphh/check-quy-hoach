import { Router, Request, Response } from 'express';
import { LayersService } from './layers.service';

export const LayersController = Router();
const service = new LayersService();

LayersController.get('/', async (req: Request, res: Response) => {
  const layers = await service.list();
  res.json(layers);
});

LayersController.post('/toggle', async (req: Request, res: Response) => {
  // placeholder: remember toggles client-side
  res.json({ ok: true });
});
