const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get streams
router.get("/", (req, res) => {
  db.query("SELECT * FROM class_streams", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add stream
router.post("/add", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO class_streams(name) VALUES(?)",
    [name],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Stream added successfully"
      });
    }
  );
});

module.exports = router;;