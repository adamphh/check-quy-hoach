
# GENERATE_PROJECT.prompt.md

# Copilot — Generate Full Project Based on Spec

You are generating a complete software project from scratch.  
Use the instructions below as the *exact blueprint* for generating the project structure, code, database models, API routes, frontend logic, and configuration files.

All code must follow the specification in:  
`land_planning_copilot.spec.md` (located in the project root)

---

## 1. Create the project structure

Create the following repository layout:

/backend        → NestJS (REST API)
/frontend       → Next.js 14 (App Router)
/infrastructure → docker-compose, env samples
/spec           → land_planning_copilot.spec.md

---

## 2. Backend – Generate NestJS Code

Create a new NestJS project inside /backend:
- REST API module structure:
auth/
parcels/
layers/
export/
me/
admin/
common/
database/

Requirements:
- TypeScript
- Prisma ORM or DrizzleORM
- PostgreSQL + PostGIS
- JWT access token + refresh token
- DTO validation with class-validator

Modules to implement:

### Auth Module
- register, login, refresh, logout, me
- bcrypt hashing

### Parcels Module
Endpoints:
POST /parcels/search
GET /parcels/by-location?lat=&lng=
GET /parcels/:id
Internal logic:
- Use PostGIS ST_Contains
- Return GeoJSON

### Layers Module
- list layers
- toggle layers for frontend
- CRUD for admin (create from GeoJSON)

### Export Module
- Generate PDF using static map image from Mapbox Static API
- Include parcel polygon + metadata

### Admin Module
- Upload GeoJSON file
- Validate geometry
- Save to DB
- List logs

Database schema: parcels, layers, users, favorites  
Generate migration files automatically

---

## 3. Frontend – Generate Next.js 14 Code

Create Next.js app inside /frontend
- React 18, TypeScript, TailwindCSS
- Zustand
- Mapbox GL JS

Pages:
- /map
- /parcel/[id]
- /auth/login
- /auth/register
- /dashboard

Components:
- MapView, ParcelInfoPanel, LayerToggle, SearchForm, Sidebar, Header

Features:
- Click map → request /parcels/by-location
- Highlight polygon
- Show parcel info panel
- Toggle map layers
- Export PDF button
- User login/register UI

---

## 4. Infrastructure Setup
Inside /infrastructure:
- docker-compose.yml (postgres + postgis, minIO, backend, frontend)
- .env.example for backend & frontend

---

## 5. Output Requirements
Copilot must generate:
- All source code
- Folder structure
- Config files
- Database migrations
- API endpoints
- Frontend components
- Admin upload interface
- PDF export service
- Map integration
- README.md

---

## 6. Rules for Copilot
- Do not simplify
- Generate real code, not pseudocode
- Follow the spec in land_planning_copilot.spec.md
- Continue until full project is generated
