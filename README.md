# Jeevan Rekha Dialysis — Server (API)

Node.js + Express + MongoDB (Mongoose) REST API for the Jeevan Rekha Dialysis platform.

## Setup

```bash
cp .env.example .env      # then edit MONGODB_URI + secrets
npm install
npm run seed              # creates one login per role (admin/doctor/staff/patient)
npm run dev               # http://localhost:5000
```

## Seeded logins (after `npm run seed`)

| Role    | Email                      | Password     |
|---------|----------------------------|--------------|
| Admin   | admin@jeevanrekha.com      | Admin@123    |
| Doctor  | doctor@jeevanrekha.com     | Doctor@123   |
| Staff   | staff@jeevanrekha.com      | Staff@123    |
| Patient | patient@jeevanrekha.com    | Patient@123  |

## API (Phase 1)

| Method | Endpoint              | Auth        | Description                    |
|--------|-----------------------|-------------|--------------------------------|
| GET    | `/api/health`         | —           | Health check                   |
| POST   | `/api/auth/register`  | —           | Patient self-registration      |
| POST   | `/api/auth/login`     | —           | Login → access token + cookie  |
| POST   | `/api/auth/refresh`   | cookie      | Rotate access token            |
| POST   | `/api/auth/logout`    | —           | Clear refresh cookie           |
| GET    | `/api/auth/me`        | Bearer      | Current user                   |

Response shape: `{ success, message, data }`. Access token is returned in the body
(store client-side); the refresh token is set as an httpOnly cookie.

## Structure

```
src/
  config/      env, db
  models/      Mongoose schemas
  middleware/  auth (JWT), authorize (RBAC), validate, error
  controllers/ request handlers
  routes/      Express routers (mounted under /api)
  services/    token + business logic
  utils/       apiResponse, asyncHandler, ApiError
  seed/        seed.js
  app.js, server.js
```
