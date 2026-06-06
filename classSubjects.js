const express = require("express");
const router = express.Router();
const db = require("../config/db");

// assign subject to class
router.post("/assign", (req, res) => {
  const { class_stream_id, subject_id } = req.body;

  const sql = `
    INSERT INTO class_subjects (class_stream_id, subject_id)
    VALUES (?, ?)
  `;

  db.query(sql, [class_stream_id, subject_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Subject assigned to class" });
  });
});

// view assignments
router.get("/", (req, res) => {
  const sql = `
    SELECT cs.*, c.name AS class_name, s.name AS subject_name
    FROM class_subjects cs
    JOIN class_streams c ON cs.class_stream_id = c.id
    JOIN subjects s ON cs.subject_id = s.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

module.exports = router;