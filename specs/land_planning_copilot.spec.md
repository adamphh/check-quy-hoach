
# land_planning_copilot.spec.md

## Project: Land Use Planning Checker – VN

## Tech Stack
### Frontend
- Next.js 14 (App Router)
- React 18
- TypeScript
- TailwindCSS
- Mapbox GL JS
- Zustand (state management)

### Backend
- NestJS (REST API)
- Node.js 20+
- TypeScript
- JWT + Refresh Token
- class-validator

### Database
- PostgreSQL + PostGIS
- Prisma ORM or DrizzleORM

### Storage
- S3-compatible (MinIO hoặc AWS S3)

---

## 1. Features to Implement

### 1.1 Parcel Search (by map_no, parcel_no, ward/district/province)
Input:
{
  "province": "string",
  "district": "string",
  "ward": "string",
  "map_no": "string",
  "parcel_no": "string"
}

Output:
{
  "parcel_id": string,
  "geometry": GeoJSONPolygon,
  "info": {
      "area": number,
      "land_type": string,
      "planning_2030": string,
      "planning_2050": string
  }
}

### 1.2 Search by GPS coordinate
GET /parcels/by-location?lat=X&lng=Y  
Logic: ST_Contains → return parcel data.

### 1.3 Map Layers
GET /layers  
Each layer:
{
  id, name, type, year, color, geometry
}

### 1.4 Parcel Detail Panel
Fields:
- map_no
- parcel_no
- area
- land_type
- planning_2030
- planning_2050
- construction boundary

### 1.5 PDF Export
POST /export/pdf  
Include:
- Map snapshot
- Highlight polygon
- Parcel metadata

### 1.6 User Accounts
Auth flow:
POST /auth/register  
POST /auth/login  
POST /auth/refresh  
GET /me  

Users can:
- Save favorites
- Add notes to parcels

### 1.7 Admin Panel
Endpoints:
- Upload GeoJSON: POST /admin/layers/import-geojson
- Upload parcels: POST /admin/parcels/import-geojson
- Remove layer/parcel
- Logs

---

## 2. Database Schema

### parcels
id UUID PK  
province VARCHAR  
district VARCHAR  
ward VARCHAR  
map_no VARCHAR  
parcel_no VARCHAR  
area NUMERIC  
land_type VARCHAR  
planning_2030 VARCHAR  
planning_2050 VARCHAR  
geometry GEOMETRY(POLYGON, 4326)  
created_at TIMESTAMP  
updated_at TIMESTAMP  

### layers
id UUID PK  
name VARCHAR  
year INT  
type VARCHAR  
color VARCHAR  
geometry GEOMETRY  
created_at TIMESTAMP  
updated_at TIMESTAMP  

### users
id UUID PK  
email VARCHAR UNIQUE  
password_hash VARCHAR  
created_at TIMESTAMP  
updated_at TIMESTAMP  

### favorites
id UUID PK  
user_id UUID FK  
parcel_id UUID FK  
created_at TIMESTAMP  

---

## 3. API Structure (NestJS)
Controllers:
- AuthController
- ParcelsController
- LayersController
- ExportController
- MeController
- AdminController

---

## 4. Frontend Structure (Next.js)
- /map
- /parcel/[id]
- /auth/login
- /auth/register
- /dashboard

Components:
- MapView
- LayerToggle
- ParcelInfoPanel
- SearchForm
- Header
- Sidebar

---

## 5. Non-Functional Requirements
- API < 200ms
- Spatial index required
- Secure env
- Logging (Pino/Winston)

---

## 6. Tasks for Copilot to Execute
- Generate NestJS full backend
- Generate database schema (Prisma/Drizzle)
- Implement controllers/services
- Implement spatial queries using PostGIS
- Implement Next.js frontend with Mapbox
- Build PDF export service
- Build admin layer upload tool
