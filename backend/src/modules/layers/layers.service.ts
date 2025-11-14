import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export class LayersService {
  async list() {
    const rows = await prisma.layer.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
    return rows.map(r => ({ id: r.id, name: r.name, year: r.year, type: r.type, color: r.color }));
  }

  async createFromGeoJSON(payload: any) {
    // Validate geometry and insert layer — left as exercise for admin endpoint
    const layer = await prisma.layer.create({ data: { name: payload.name || 'uploaded-layer', geometry: Buffer.from(JSON.stringify(payload.geometry)) } });
    return layer;
  }
}
