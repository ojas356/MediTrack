// routes/diagnosis.js
// Handles: POST /diagnosis  →  add a diagnosis to a visit

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /diagnosis
// Body: { visit_id, illness, notes }
router.post('/', async (req, res) => {
  const { visit_id, illness, notes } = req.body;

  if (!visit_id || !illness) {
    return res.status(400).json({ error: 'visit_id and illness are required.' });
  }

  try {
    const sql = `INSERT INTO Diagnosis (visit_id, illness, notes) VALUES (?, ?, ?)`;
    const [result] = await db.execute(sql, [visit_id, illness, notes || null]);

    res.status(201).json({ message: 'Diagnosis added.', diagnosis_id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Visit ID "${visit_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
