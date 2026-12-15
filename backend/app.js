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
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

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

const PORT = Number(process.env.PORT) || 3333;

sequelize.sync({ alter: true }).then(async () => {
  await seedAdmin();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
