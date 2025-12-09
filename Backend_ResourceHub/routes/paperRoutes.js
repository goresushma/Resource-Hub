const express = require("express");
const paperRoutes = express.Router();
const uploadController = require("../controllers/uploadController");

const auth = require("../middlewares/userAuth");
const admin = require("../middlewares/admin");
const upload = require("../middlewares/uploadMulter");

paperRoutes.post(
  "/upload",
  auth,
  admin,
  upload.single("paper"),
  uploadController.uploadPaper
);

paperRoutes.get("/", auth, uploadController.listPapers);
paperRoutes.get("/download/:id", auth, uploadController.downloadPaper);
paperRoutes.delete("/:id", auth, admin, uploadController.deletePaper);

module.exports = paperRoutes;
