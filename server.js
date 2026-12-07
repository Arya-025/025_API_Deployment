// Hanya untuk dijalankan di lokal (npm start).
// Di Vercel, yang dipakai adalah index.js yang meng-export app.
const app = require('./index');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
