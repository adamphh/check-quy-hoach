import { Router, Request, Response } from 'express';
import multer from 'multer';
import { LayersService } from '../layers/layers.service';

export const AdminController = Router();
const upload = multer({ storage: multer.memoryStorage() });
const layersService = new LayersService();

AdminController.post('/layers/import-geojson', upload.single('file'), async (req: Request, res: Response) => {
  const file = req.file;
  if (!file) return res.status(400).json({ error: 'file required' });
  try {
    const json = JSON.parse(file.buffer.toString());
    const layer = await layersService.createFromGeoJSON({ name: json.name || 'imported', geometry: json });
    res.json({ id: layer.id });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

AdminController.get('/logs', async (req: Request, res: Response) => {
  // placeholder: integrate with real logging backend
  res.json({ logs: [] });
});
