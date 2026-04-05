// routes/accident.js
// Handles: POST /accident  →  add an accident record for a patient

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /accident
// Body: { patient_id, description, date }
router.post('/', async (req, res) => {
  const { patient_id, description, date } = req.body;

  if (!patient_id || !description || !date) {
    return res.status(400).json({ error: 'patient_id, description, and date are required.' });
  }

  try {
    const sql = `INSERT INTO Accident (patient_id, description, date) VALUES (?, ?, ?)`;
    const [result] = await db.execute(sql, [patient_id, description, date]);

    res.status(201).json({ message: 'Accident record added.', accident_id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Patient ID "${patient_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
