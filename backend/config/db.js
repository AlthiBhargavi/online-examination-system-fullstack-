import mysql from "mysql2";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Bhargu@123",
  database: "online_exam"
});

export default db;
