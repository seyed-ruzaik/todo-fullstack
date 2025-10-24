# Frontend README (apps/web)

## Setup & Run
```bash
cd apps/web
npm install
cp .env.example .env    # VITE_API_URL=http://localhost:4000
npm run dev             # http://localhost:5173
```

## Features
- Create / Edit / Delete / Toggle todos
- Optimistic UI, inline errors, loading states

## Assumptions / Limitations
- Single page (no router)
- No auth
- Requires backend running and reachable at `VITE_API_URL`
