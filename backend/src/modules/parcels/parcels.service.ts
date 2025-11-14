import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ParcelsService {
  async search(filters: any) {
    // Simple filter search — expand to full spec later
    const where: any = {};
    if (filters.province) where.province = filters.province;
    if (filters.map_no) where.mapNo = filters.map_no;
    if (filters.parcel_no) where.parcelNo = filters.parcel_no;
    const rows = await prisma.parcel.findMany({ where, take: 50 });
    return rows.map(r => ({ parcel_id: r.id, geometry: r.geometry, info: { area: r.area, land_type: r.landType, planning_2030: r.planning2030, planning_2050: r.planning2050 } }));
  }

  async findByLocation(lat: number, lng: number) {
    // Use raw query with PostGIS ST_Contains — Prisma does not natively map PostGIS geometry types in raw queries
    const q = `SELECT p.id, p.province, p.district, p.ward, p.map_no, p.parcel_no, p.area, p.land_type, p.planning_2030, p.planning_2050, ST_AsGeoJSON(p.geometry) as geometry_json FROM parcel p WHERE ST_Contains(p.geometry, ST_SetSRID(ST_Point($1, $2), 4326)) LIMIT 1`;
    const res: any = await prisma.$queryRawUnsafe(q.replace('$1', String(lng)).replace('$2', String(lat)));
    if (!res || res.length === 0) return null;
    const row = res[0];
    return { parcel_id: row.id, geometry: JSON.parse(row.geometry_json), info: { area: row.area, land_type: row.land_type, planning_2030: row.planning_2030, planning_2050: row.planning_2050 } };
  }

  async findById(id: string) {
    const p = await prisma.parcel.findUnique({ where: { id } });
    if (!p) return null;
    return { parcel_id: p.id, geometry: p.geometry, info: { area: p.area, land_type: p.landType, planning_2030: p.planning2030, planning_2050: p.planning2050 } };
  }
}
