const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all subjects
router.get("/", (req, res) => {
  db.query("SELECT * FROM subjects", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// CREATE subject
router.post("/add", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO subjects (name) VALUES (?)",
    [name],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Subject added successfully" });
    }
  );
});

// UPDATE subject
router.put("/:id", (req, res) => {
  const { name } = req.body;

  db.query(
    "UPDATE subjects SET name = ? WHERE id = ?",
    [name, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Subject updated" });
    }
  );
});

// DELETE subject
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM subjects WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Subject deleted" });
    }
  );
});

module.exports = router;