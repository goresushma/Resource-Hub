const db = require("../config/db");

const createPapersTable = async () => {
  await db.query(`
    CREATE TABLE IF NOT EXISTS papers(
    id INT AUTO_INCREMENT PRIMARY KEY,
    subject VARCHAR(100)  NOT NULL,
    year VARCHAR(10) NOT NULL,
    file_path VARCHAR(300) NOT NULL,
    original_name VARCHAR(100) NOT NULL,
    uploaded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log("papers table created");
};

const savePaper = async (subject, year, filePath, originalName, uploadedBy) => {
  await db.query(
    "INSERT INTO papers(subject, year, file_path, original_name, uploaded_by) VALUES (?,?,?,?,?)",
    [subject, year, filePath, originalName, uploadedBy]
  );
};

const getAllPapers = async (filters = {}) => {
  const { subject, year } = filters;
  let sql = "SELECT * FROM papers";

  const params = [];
  const conditions = [];

  if (subject) {
    conditions.push("subject=?");
    params.push(subject);
  }

  if (year) {
    conditions.push("year=?");
    params.push(year);
  }

  if (conditions.length) sql += " WHERE " + conditions.join(" AND ");
  sql += " ORDER BY created_at DESC ";

  const [rows] = await db.query(sql, params);
  return rows;
};

const getPaperById = async (id) => {
  const [rows] = await db.query("SELECT * FROM papers WHERE id =?", [id]);
  return rows[0];
};

const deletePaperById = async (id) => {
  await db.query("DELETE FROM papers WHERE id=?", [id]);
};

module.exports = {
  createPapersTable,
  savePaper,
  getAllPapers,
  getPaperById,
  deletePaperById,
};
