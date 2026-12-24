const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const courseRoutes = require("./routes/courseRoute");
const teacherRoutes = require("./routes/teacherRoute");
const groupRoutes = require("./routes/groupRoute");
const studentRoutes = require("./routes/studentRoute");
const leadRoutes = require("./routes/leadRoute");
const attendanceRoutes = require("./routes/attendanceRoute");
const paymentRoutes = require("./routes/paymentRoute");
const authRoutes = require("./routes/authRoute");
const { seedAdmin } = require("./controller/authController");
const cors = require("cors");

const { setupSwagger } = require("./swagger/swagger");

dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    // Localhost va Vercel frontend (https://crm-project-u7ny.vercel.app) so'rovlariga ruxsat beradi
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

// Vercel linkiga kirganda backend ishlayotganini tekshirish uchun
app.get("/", (req, res) => {
  res.send("Backend Vercel-da muvaffaqiyatli ishlamoqda!");
});

// /api manziliga kirganda xato o'rniga status va endpointlar ro'yxatini ko'rsatish uchun
app.get("/api", (req, res) => {
  res.json({
    status: "ok",
    message: "CRM API muvaffaqiyatli ishlamoqda!",
    endpoints: [
      "/api/auth",
      "/api/courses",
      "/api/teachers",
      "/api/groups",
      "/api/students",
      "/api/leads",
      "/api/attendance",
      "/api/payments",
    ],
  });
});

// Bazani ulash va birinchi marta jadvallarni/adminni yaratish (Vercel Serverless uchun xavfsiz usul)
let isInitialized = false;
async function initDatabase() {
  if (!isInitialized) {
    await sequelize.sync(); // { alter: true } o'rniga oddiy sync() ishlatildi (Vercel timeout bo'lmasligi uchun)
    await seedAdmin();
    isInitialized = true;
  }
}

// Vercel-da har bir so'rovdan oldin baza ulanganini tekshirish
app.use(async (req, res, next) => {
  try {
    await initDatabase();
    next();
  } catch (err) {
    console.error("Database ulanish xatosi:", err);
    res
      .status(500)
      .json({ message: "Database connection error", error: err.message });
  }
});

// Routes
app.use("/api", courseRoutes);
app.use("/api", teacherRoutes);
app.use("/api", groupRoutes);
app.use("/api", studentRoutes);
app.use("/api", leadRoutes);
app.use("/api", attendanceRoutes);
app.use("/api", paymentRoutes);
app.use("/api", authRoutes);

setupSwagger(app);

// Lokal kompyuterda o'zingiz ishga tushirganingizda (npm start / nodemon) ishlaydi
if (process.env.NODE_ENV !== "production") {
  const PORT = Number(process.env.PORT) || 3333;
  initDatabase().then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  });
}

// Vercel backendni ishga tushirishi uchun asosiy eksport
module.exports = app;
