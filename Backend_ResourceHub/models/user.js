const db = require("../config/db");

const createUserTable = async () => {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NUll,
    role ENUM('user', 'admin') DEFAULT 'user',
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log("Table create successfully");
};

const createUser = async (user_name, email, hashedPassword, role = "user") => {
  await db.query(
    "INSERT INTO users (user_name, email, password, role) VALUES (?, ?, ?, ?)",
    [user_name, email, hashedPassword, role]
  );
};

const findByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

module.exports = {
  createUserTable,
  createUser,
  findByEmail,
};
