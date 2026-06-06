const express = require("express");
const router = express.Router();
const db = require("../config/db");

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";

  db.query(sql, [username, password], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length > 0) {
      const user = results[0];

      res.json({
        success: true,
        message: "Login successful",
        user: {
          id: user.id,
          username: user.username,
          role: user.role
        }
      });

    } else {
      res.json({
        success: false,
        message: "Invalid credentials"
      });
    }
  });
});

module.exports = router;