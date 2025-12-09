const multer = require("multer");
const fs = require("fs");
const path = require("path");

//ensures upload folder exists
const uploadDir = path.join(__dirname, "..", "uploads", "papers");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, uniqueName + ext);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext !== ".pdf") {
    cb(new Error("Only PDF files are allowed"), false);
  } else {
    cb(null, true);
  }
};

const limits = {
  fileSize: 10 * 1024 * 1024,
};

// use multer's expected option name `fileFilter`
const upload = multer({ storage, fileFilter, limits });

module.exports = upload;
