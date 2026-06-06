const express = require("express");
const router = express.Router();
const db = require("../config/db");
const PDFDocument = require("pdfkit");

// CLASS PDF REPORT
router.get("/class/:classId", (req, res) => {

    const classId = req.params.classId;

    const sql = `
        SELECT 
            s.first_name,
            s.last_name,
            SUM(sc.total) AS total_marks,
            AVG(sc.total) AS average,
            RANK() OVER (ORDER BY SUM(sc.total) DESC) AS position
        FROM students s
        JOIN scores sc ON s.id = sc.student_id
        WHERE s.class_stream_id = ?
        GROUP BY s.id
        ORDER BY total_marks DESC
    `;

    db.query(sql, [classId], (err, results) => {

        if (err) return res.status(500).json(err);

        const doc = new PDFDocument();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=class_report.pdf"
        );

        doc.pipe(res);

        // HEADER
        doc.fontSize(20).text("IKONEX ACADEMY", { align: "center" });
        doc.fontSize(16).text("CLASS PERFORMANCE REPORT", { align: "center" });
        doc.moveDown();

        // TABLE HEADER
        doc.fontSize(12);
        doc.text("NAME", 50);
        doc.text("TOTAL", 200);
        doc.text("AVERAGE", 300);
        doc.text("POSITION", 420);

        doc.moveDown();

        // DATA
        results.forEach((row) => {
            doc.text(`${row.first_name} ${row.last_name}`, 50);
            doc.text(row.total_marks.toString(), 200);
            doc.text(parseFloat(row.average).toFixed(2), 300);
            doc.text(row.position.toString(), 420);
            doc.moveDown();
        });

        doc.end();
    });
});

module.exports = router;