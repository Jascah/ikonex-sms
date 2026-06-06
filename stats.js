const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET DASHBOARD STATS
router.get("/", (req, res) => {

  const stats = {};

  db.query("SELECT COUNT(*) AS total_students FROM students", (err, students) => {
    if (err) return res.status(500).json(err);

    stats.students = students[0].total_students;

    db.query("SELECT COUNT(*) AS total_subjects FROM subjects", (err, subjects) => {
      if (err) return res.status(500).json(err);

      stats.subjects = subjects[0].total_subjects;

      db.query("SELECT COUNT(*) AS total_scores FROM scores", (err, scores) => {
        if (err) return res.status(500).json(err);

        stats.scores = scores[0].total_scores;

        db.query("SELECT AVG(total) AS avg_score FROM scores", (err, avg) => {
          if (err) return res.status(500).json(err);

          stats.average = avg[0].avg_score || 0;

          res.json(stats);
        });
      });
    });
  });

});

module.exports = router;