// routes/surgery.js
// Handles: POST /surgery  →  add a surgery record for a patient

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /surgery
// Body: { patient_id, surgery_name, date }
router.post('/', async (req, res) => {
  const { patient_id, surgery_name, date } = req.body;

  if (!patient_id || !surgery_name || !date) {
    return res.status(400).json({ error: 'patient_id, surgery_name, and date are required.' });
  }

  try {
    const sql = `INSERT INTO Surgery (patient_id, surgery_name, date) VALUES (?, ?, ?)`;
    const [result] = await db.execute(sql, [patient_id, surgery_name, date]);

    res.status(201).json({ message: 'Surgery record added.', surgery_id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Patient ID "${patient_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
