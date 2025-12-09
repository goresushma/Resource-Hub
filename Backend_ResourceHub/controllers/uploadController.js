const fs = require("fs");
const path = require("path");
const papersModel = require("../models/papers");

exports.uploadPaper = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No File Found" });
    }

    const { subject, year } = req.body;
    if (!subject || !year) {
      fs.unlinkSync(req.file.path);
      return res
        .status(400)
        .json({ message: "Subject And Year Both ARe Required!!" });
    }

    const filePath = path
      .relative(process.cwd(), req.file.path)
      .replace(/\\/g, "/");
    await papersModel.savePaper(
      subject,
      year,
      filePath,
      req.file.originalname,
      req.user.id
    );
    res.status(201).json({ message: "File Uploaded Successfully!!" });
  } catch (error) {
    console.log("Upload Error:", error);

    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.status(500).json({ message: "Server Error While Uploading" });
  }
};

exports.listPapers = async (req, res, next) => {
  try {
    const { subject, year } = req.query;
    const rows = await papersModel.getAllPapers({ subject, year });
    res.json(rows);
  } catch (error) {
    console.error("error :", error);
    return res
      .status(500)
      .json({ message: "Server Error cannot get all papers" });
  }
};

exports.downloadPaper = async (req, res, next) => {
  try {
    const { id } = req.params;
    const paper = await papersModel.getPaperById(id);
    if (!paper) {
      return res.status(400).json({ message: "Can't Find Paper" });
    }

    const absolutePath = path.join(process.cwd(), paper.file_path);
    if (!fs.existsSync(absolutePath)) {
      return res.status(404).json({ message: "File Not Found" });
    }
    res.download(absolutePath, paper.original_name);
  } catch (error) {
    console.error("Download Error:", error);
    return res.status(500).json({ message: "Server Error while Downloading" });
  }
};

exports.deletePaper = async (req, res, next) => {
  try {
    const { id } = req.params;
    const paper = await papersModel.getPaperById(id);
    if (!paper) {
      return res.status(400).json({ message: "paper Not Found" });
    }

    try {
      const absolutePath = path.join(process.cwd(), paper.file_path);
      if (fs.existsSync(absolutePath)) {
        fs.unlinkSync(absolutePath);
      }
    } catch (e) {
      console.warn("file deletion wanr", e.message);
    }

    await papersModel.deletePaperById(id);
    res.json({ message: "Deleted file Successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    return res.status(500).json({ message: "Server Error while Deleting" });
  }
};
