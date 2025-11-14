# check-quy-hoach
Land Use Planning Checker - Project Specification

1. Overview

Hệ thống web cho phép người dùng tra cứu thông tin thửa đất, tình trạng
quy hoạch, các lớp bản đồ liên quan và xuất báo cáo.

2. Goals

-   Cung cấp thông tin quy hoạch chính xác, trực quan.
-   Hỗ trợ tìm kiếm thửa đất nhanh bằng nhiều phương thức.
-   Hiển thị bản đồ quy hoạch dạng GIS.
-   Tạo báo cáo rõ ràng cho khách hàng.

3. Scope

3.1 User Roles

-   Guest
-   User (Login)
-   Admin

4. Functional Requirements

4.1 Tra cứu thửa đất

-   Nhập số thửa, số tờ, xã/huyện/tỉnh.
-   Tìm kiếm và hiển thị thông tin thửa đất.

4.2 Tra cứu theo vị trí

-   Click vào bản đồ để lấy tọa độ.
-   Backend trả về thửa đất chứa tọa độ.

4.3 Hiển thị bản đồ quy hoạch

Layers: - base_map - administrative_boundary - current_land_use -
master_plan_2030 - master_plan_2050 - transport_planning -
restricted_area

4.4 Chi tiết thửa đất

Thông tin gồm: - Area - Land type - Planning 2030 / 2050 - Construction
boundary

4.5 PDF Export

-   Snapshot bản đồ
-   Polygon highlight
-   QR link
-   Dữ liệu quy hoạch

4.6 Admin Panel

-   Import GeoJSON/SHP
-   Map fields
-   Rollback version
-   Manage user

5. Non-functional Requirements

-   Map load < 2s
-   Query < 1s
-   JWT Auth
-   Rate limit API

6. Technology Stack

-   Frontend: React/Next.js + Mapbox
-   Backend: Node/NestJS
-   Database: PostgreSQL + PostGIS

7. API Endpoints

GET /parcels/search

GET /parcels/by-location

GET /layers

8. Database Models

parcels

planning_layers

---

## Generated Scaffold

This repository now contains a generated scaffold for backend, frontend and infrastructure.

Structure:
- `/backend` — Nest-style TypeScript REST API (Prisma + PostGIS scaffolding)
- `/frontend` — Next.js 14 (App Router) TypeScript app with Mapbox/Tailwind scaffold
- `/infrastructure` — `docker-compose.yml`, `.env.example` to run Postgres+PostGIS and MinIO

Quick start (development):

1. Copy env files (examples are inside `infrastructure`):

```bash
cp infrastructure/.env.example .env
cp infrastructure/.env.example backend/.env
cp infrastructure/.env.example frontend/.env
```

2. Start services with Docker Compose:

```bash
docker compose -f infrastructure/docker-compose.yml up --build
```

3. Backend: install and run locally (optional):

```bash
cd backend
npm install
npm run dev
# generate prisma client
npx prisma generate
npx prisma migrate dev --name init
node prisma/seed.js
```

4. Frontend: install and run locally (optional):

```bash
cd frontend
npm install
npm run dev
```

Next steps I can do for you:
- Run `npm install` in backend/frontend
- Wire-up JWT middleware and secure endpoints
- Implement full PostGIS geometry handling and GeoJSON responses

If you want me to continue and implement more details (full controllers, tests, or run containers), tell me which step to take next.