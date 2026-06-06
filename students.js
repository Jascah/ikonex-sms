const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all students
router.get("/", (req, res) => {
  const sql = `
    SELECT s.*, c.name AS class_name
    FROM students s
    LEFT JOIN class_streams c
    ON s.class_stream_id = c.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add student
router.post("/add", (req, res) => {
  const {
    admission_no,
    first_name,
    last_name,
    gender,
    dob,
    class_stream_id
  } = req.body;

  const sql = `
    INSERT INTO students
    (admission_no, first_name, last_name, gender, dob, class_stream_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      admission_no,
      first_name,
      last_name,
      gender,
      dob,
      class_stream_id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Student added successfully"
      });
    }
  );
});
router.put("/:id", (req, res) => {
  const { first_name, last_name, gender, class_stream_id } = req.body;

  const sql = `
    UPDATE students 
    SET first_name=?, last_name=?, gender=?, class_stream_id=?
    WHERE id=?
  `;

  db.query(
    sql,
    [first_name, last_name, gender, class_stream_id, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Student updated successfully" });
    }
  );
});
router.put("/:id", (req, res) => {
  const { first_name, last_name, gender, class_stream_id } = req.body;

  const sql = `
    UPDATE students 
    SET first_name=?, last_name=?, gender=?, class_stream_id=?
    WHERE id=?
  `;

  db.query(
    sql,
    [first_name, last_name, gender, class_stream_id, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Student updated successfully" });
    }
  );
});

module.exports = router;