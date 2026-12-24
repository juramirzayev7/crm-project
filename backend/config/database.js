const { Sequelize } = require("sequelize");
const pg = require("pg"); // Vercel'da pg paketi yo'qolib qolmasligi uchun shart
require("dotenv").config();

const isProduction = process.env.NODE_ENV === "production";

// Agar bulutli bazadan bitta tayyor DATABASE_URL link berilgan bo'lsa (Neon/Supabase)
const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: "postgres",
      dialectModule: pg,
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    })
  : new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 5432,
        dialect: "postgres",
        dialectModule: pg,
        logging: false,
        dialectOptions: isProduction
          ? {
              ssl: {
                require: true,
                rejectUnauthorized: false,
              },
            }
          : {},
      },
    );

module.exports = sequelize;
