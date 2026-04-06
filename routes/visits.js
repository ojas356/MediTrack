// routes/visits.js
// Handles: POST /visits  →  add a new visit for a patient

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /visits
// Body: { patient_id, date, reason, doctor_name, doctor_id }
router.post('/', async (req, res) => {
  const { patient_id, date, reason, doctor_name, doctor_id } = req.body;

  if (!patient_id || !date) {
    return res.status(400).json({ error: 'patient_id and date are required.' });
  }

  try {
    const sql = `
      INSERT INTO Visit (patient_id, date, reason, doctor_name, doctor_id)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      patient_id,
      date,
      reason || null,
      doctor_name || null,
      doctor_id || null
    ]);

    res.status(201).json({
      message: 'Visit added successfully.',
      visit_id: result.insertId   // Auto-generated ID, useful for adding diagnosis/prescription/test
    });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Patient ID "${patient_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
