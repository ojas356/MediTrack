// routes/condition.js
// Handles: POST /condition  →  add a chronic condition for a patient

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /condition
// Body: { patient_id, condition_name, notes }
router.post('/', async (req, res) => {
  const { patient_id, condition_name, notes } = req.body;

  if (!patient_id || !condition_name) {
    return res.status(400).json({ error: 'patient_id and condition_name are required.' });
  }

  try {
    const sql = `INSERT INTO \`Condition\` (patient_id, condition_name, notes) VALUES (?, ?, ?)`;
    const [result] = await db.execute(sql, [patient_id, condition_name, notes || null]);

    res.status(201).json({ message: 'Condition added.', condition_id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Patient ID "${patient_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
