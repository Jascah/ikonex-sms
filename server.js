
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./config/db");
const classRoutes = require("./routes/classes");
const studentRoutes = require("./routes/students");
const subjectRoutes = require("./routes/subjects");
const scoreRoutes = require("./routes/scores");
const resultRoutes = require("./routes/results");
const pdfRoutes = require("./routes/pdf");
const classSubjectRoutes = require("./routes/classSubjects");
const classPdfRoutes = require("./routes/classPdf");
const authRoutes = require("./routes/auth");
const statsRoutes = require("./routes/stats");
const classStreamRoutes = require("./routes/classStreams");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/classes", classRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/scores", scoreRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/pdf", pdfRoutes);
app.use("/api/class-subjects", classSubjectRoutes);
app.use("/api/pdf", classPdfRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/class-streams", classStreamRoutes);

app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) {
      return res.send("Database Error");
    }
    res.send("Database Connected OK");
  });
});

app.get("/", (req, res) => {
  res.send("Ikonex Student Management API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});