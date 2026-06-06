const express = require("express");
const router = express.Router();
const db = require("../config/db");
const PDFDocument = require("pdfkit");

// PDF REPORT ROUTE
router.get("/pdf", (req, res) => {

const sql = `
  SELECT 
    st.first_name,
    st.last_name,
    sub.name AS subject,
    s.exam_score,
    s.cat_score,
    s.total
  FROM scores s
  JOIN students st ON st.id = s.student_id
  JOIN subjects sub ON sub.id = s.subject_id
  ORDER BY st.id
`;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=class_report.pdf");

    doc.pipe(res);

    // HEADER
    doc.fontSize(20).text("IKONEX ACADEMY", { align: "center" });
    doc.fontSize(14).text("CLASS PERFORMANCE REPORT", { align: "center" });

    doc.moveDown();

    // If no data
    if (results.length === 0) {
      doc.fontSize(12).text("No scores available yet.");
      doc.end();
      return;
    }

   doc.fontSize(16).text("------------------------------------------------------------");
doc.fontSize(14).text("NAME              SUBJECT        EXAM   CAT   TOTAL");
doc.fontSize(16).text("------------------------------------------------------------");

results.forEach(r => {

  const name = `${r.first_name} ${r.last_name}`;

  doc.fontSize(12).text(
    `${name.padEnd(18)} ${String(r.subject).padEnd(14)} ${r.exam_score.toString().padEnd(6)} ${r.cat_score.toString().padEnd(6)} ${r.total}`
  );
});
doc.fontSize(16).text("------------------------------------------------------------");

    doc.end();
  });
});

module.exports = router;