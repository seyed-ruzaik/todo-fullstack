# Backend README (apps/server)

## Setup & Run
```bash
cd apps/server
npm install
cp .env.example .env   # fill MONGODB_URI and PORT
npm run dev            # http://localhost:4000/health
```

## MongoDB Connection Notes
- Recommended: **MongoDB Atlas** (free tier).
- Steps: create Cluster → Database User → Network Access (allow IP) → copy connection string.
- `.env` example:
```ini
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
PORT=4000
```

## API Endpoints
- `GET /health`
- `GET /api/todos`
- `POST /api/todos`
- `PUT /api/todos/:id`
- `PATCH /api/todos/:id/done`
- `DELETE /api/todos/:id`

## Assumptions / Limitations
- No auth (single-user demo)
- Title required; description optional; length limits enforced
- No pagination / sorting params (simple scope)
