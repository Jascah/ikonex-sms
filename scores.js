const express = require("express");
const router = express.Router();
const db = require("../config/db");
// ADD SCORE (WITH DUPLICATE CHECK)
router.post("/add", (req, res) => {
  const { student_id, subject_id, exam_score, cat_score } = req.body;

  const total = exam_score + cat_score;

  const check = `
    SELECT * FROM scores 
    WHERE student_id = ? AND subject_id = ?
  `;

  db.query(check, [student_id, subject_id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length > 0) {
      return res.json({
        message: "Score already exists for this student & subject"
      });
    }

    const sql = `
      INSERT INTO scores (student_id, subject_id, exam_score, cat_score, total)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [student_id, subject_id, exam_score, cat_score, total],
      (err) => {
        if (err) return res.status(500).json(err);

        res.json({ message: "Score added successfully" });
      }
    );
  });
});
// GET ALL SCORE
router.get("/", (req, res) => {
  const sql = `
    SELECT s.*, st.first_name, st.last_name, sub.name AS subject
    FROM scores s
    JOIN students st ON s.student_id = st.id
    JOIN subjects sub ON s.subject_id = sub.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;