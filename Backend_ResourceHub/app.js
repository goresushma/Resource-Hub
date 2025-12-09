//external modules
require("dotenv").config();
const cors = require("cors");
const express = require("express");
const app = express();

//local modules
const db = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const paperRoutes = require("./routes/paperRoutes");
//const userDB = require("./models/userdb");
//userDB.createUserTable();
//const userDB = require("./models/papers");
//userDB.createPapersTable();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/api/users", userRoutes);
app.use("/api/papers", paperRoutes);

db.query("SELECT 1")
  .then(() => console.log("Database connected successfully."))
  .catch((err) => console.error("Database connection failed:", err));

const port = 3000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
