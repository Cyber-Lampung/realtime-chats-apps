import mysql2 from "mysql2/promise";

// const DB_PORT = parseInt(process.env.DB_PORT) as number | undefined;

const db = await mysql2.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  port: 4000,
  database: process.env.DB_DATABASE,
  ssl: {
    rejectUnauthorized: false,
  },
  queueLimit: 10,
  connectionLimit: 10,
  timezone: "local",
});

export default db;
