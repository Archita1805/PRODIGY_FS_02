# Backend (Node + Express)

1. Copy `.env.example` to `.env` and fill `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:
   ```
   npm install
   ```
3. Run in dev mode:
   ```
   npm run dev
   ```
4. API:
   - POST /api/auth/register
   - POST /api/auth/login
   - GET /api/auth/me
   - GET /api/employees
   - POST /api/employees
   - GET /api/employees/:id
   - PUT /api/employees/:id
   - DELETE /api/employees/:id
