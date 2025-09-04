# MERN Employee CRUD — Ready-to-run Zip

## Steps to run locally

1. Unzip and open terminal.
2. Backend:
   - Go to `backend/`
   - Copy `.env.example` to `.env` and set `MONGO_URI` (MongoDB connection) and `JWT_SECRET`.
   - Run:
     ```
     npm install
     npm run dev
     ```
   - Backend will start on port 5000.

3. Frontend:
   - Go to `client/`
   - Run:
     ```
     npm install
     npm start
     ```
   - Frontend will start on port 3000 and proxy API to port 5000.

4. Create an admin:
   - Use Postman or curl to POST `/api/auth/register` with `{ "name": "Admin", "email": "admin@example.com", "password": "123456" }`
   - Then login from the frontend or POST `/api/auth/login`.

## Notes
- This zip contains source code only. You must run `npm install` in both `backend` and `client`.
- Do NOT commit a real `.env` with secrets. Use `.env` locally.
