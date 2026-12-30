const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ...(process.env.DB_SSL === "true"
    ? {
        ssl: {
          rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false",
        },
      }
    : {}),
  ...(process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === "true"
    ? { allowPublicKeyRetrieval: true }
    : {}),
  waitForConnections: true,
  connectionLimit: 50,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  timezone: 'Z',
});

pool.on("acquire", (connection) => {
  // console.log("Connection %d acquired", connection.threadId);
});

pool.on("release", (connection) => {
  // console.log("Connection %d released", connection.threadId);
});

module.exports = pool;
