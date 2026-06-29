require('dotenv').config();
const express = require('express');
const cors = require('cors');

const youtubeRoutes = require('./routes/youtube');

const app = express();
const PORT = process.env.PORT || 3000;

// API kalit mavjudligini tekshirish
if (!process.env.YOUTUBE_API_KEY) {
  console.error('\n❌ XATOLIK: YOUTUBE_API_KEY topilmadi!');
  console.error('👉 backend/.env faylini oching va ichiga YouTube API kalitingizni yozing.');
  console.error('   Kalit: https://console.cloud.google.com/\n');
  process.exit(1);
}

// CORS — frontend dan kelgan so'rovlarga ruxsat berish
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

app.use(cors({
  origin: (origin, callback) => {
    // Origin yo'q bo'lsa (masalan, curl yoki Postman) yoki ruxsat berilgan ro'yxatda bo'lsa
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: ${origin} ga ruxsat yo'q`));
    }
  },
}));

app.use(express.json());

// Barcha YouTube bilan bog'liq so'rovlar
app.use('/api/youtube', youtubeRoutes);

// Server sog'lom ekanligini tekshirish uchun
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'VidYou server ishlayapti',
    timestamp: new Date().toISOString(),
    apiKeySet: !!process.env.YOUTUBE_API_KEY,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Yo'l topilmadi: ${req.method} ${req.url}` });
});

// Xato handler
app.use((err, req, res, _next) => {
  console.error('Server xatosi:', err.message);
  res.status(500).json({ error: 'Ichki server xatosi' });
});

app.listen(PORT, () => {
  console.log(`✅ VidYou backend http://localhost:${PORT} portida ishga tushdi`);
  console.log(`🔑 API kalit: ${process.env.YOUTUBE_API_KEY ? '✅ topildi' : '❌ topilmadi'}`);
});
