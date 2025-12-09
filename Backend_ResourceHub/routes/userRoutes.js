const express = require("express");
const userRoutes = express.Router();
const regcontroller = require("../controllers/regController");

userRoutes.post("/register", regcontroller.register);
userRoutes.post("/login", regcontroller.login);

module.exports = userRoutes;
