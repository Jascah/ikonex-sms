const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE class stream
router.post("/add", (req, res) => {
  const { name } = req.body;

  const sql = "INSERT INTO class_streams (name) VALUES (?)";

  db.query(sql, [name], (err, result) => {
    if (err) return res.send(err);
    res.send({ message: "Class stream created successfully" });
  });
});

// GET all class streams
router.get("/", (req, res) => {
  db.query("SELECT * FROM class_streams", (err, results) => {
    if (err) return res.send(err);
    res.send(results);
  });
});

// GET single class stream
router.get("/:id", (req, res) => {
  const sql = "SELECT * FROM class_streams WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.send(err);
    res.send(result);
  });
});

// UPDATE class stream
router.put("/:id", (req, res) => {
  const { name } = req.body;

  const sql = "UPDATE class_streams SET name = ? WHERE id = ?";

  db.query(sql, [name, req.params.id], (err, result) => {
    if (err) return res.send(err);
    res.send({ message: "Class stream updated" });
  });
});

// DELETE class stream
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM class_streams WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.send(err);
    res.send({ message: "Class stream deleted" });
  });
});

module.exports = router;