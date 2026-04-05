// routes/prescription.js
// Handles: POST /prescription  →  add a medicine prescription to a visit

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /prescription
// Body: { visit_id, medicine, dosage }
router.post('/', async (req, res) => {
  const { visit_id, medicine, dosage } = req.body;

  if (!visit_id || !medicine) {
    return res.status(400).json({ error: 'visit_id and medicine are required.' });
  }

  try {
    const sql = `INSERT INTO Prescription (visit_id, medicine, dosage) VALUES (?, ?, ?)`;
    const [result] = await db.execute(sql, [visit_id, medicine, dosage || null]);

    res.status(201).json({ message: 'Prescription added.', prescription_id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Visit ID "${visit_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
