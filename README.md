# 3nimbelakang_API_Deployment

## Jalankan di lokal
1. `npm install`
2. Salin `.env.example` menjadi `.env`, lalu isi password database
3. `npm start` (menjalankan `server.js` lewat nodemon)

## Deploy ke Vercel
Environment Variables yang diisi: `POSTGRES_URL`, `JWT_SECRET`, `JWT_EXPIRES`.
Tes: `https://<nama-project>.vercel.app/api/komik`

## Endpoint
- POST /api/register, POST /api/login (body: email, password)
- GET /api/komik, GET /api/komik/:id
- POST /api/komik, PUT /api/komik/:id, DELETE /api/komik/:id (butuh Bearer Token)
