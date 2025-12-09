const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const user = require("../models/user");

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All Fields Are Required!!" });
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*?])[A-Za-z\d!@#$%^&*?]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(401).json({
        message:
          "password required atleast 8 characters including 1 capital letter, 1 small letter, 1 special symbol, 1 number",
      });
    }

    const userExist = await user.findByEmail(email);
    if (userExist) {
      return res.status(400).json({ message: "Email Already Exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    await user.createUser(name, email, hashPassword);
    res.status(201).json({ message: "Restration Done Succcessfully!!" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Registration Failed Or Server Error" });
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "All Fields Are Required" });
    }

    const User = await user.findByEmail(email);
    if (!User) {
      return res.status(400).json({ message: "User Not Found" });
    }

    const isMatch = await bcrypt.compare(password, User.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect Password" });
    }

    const token = jwt.sign(
      {
        id: User.id,
        email: User.email,
        role: User.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res
      .status(201)
      .json({ message: "Login Successfull!", token: token, role: User.role });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Login Failed Or Server Error" });
  }
};
