// routes/test.js
// Handles: POST /test  →  add a lab test result to a visit

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// POST /test
// Body: { visit_id, test_name, result }
router.post('/', async (req, res) => {
  const { visit_id, test_name, result } = req.body;

  if (!visit_id || !test_name) {
    return res.status(400).json({ error: 'visit_id and test_name are required.' });
  }

  try {
    const sql = `INSERT INTO Test (visit_id, test_name, result) VALUES (?, ?, ?)`;
    const [dbResult] = await db.execute(sql, [visit_id, test_name, result || null]);

    res.status(201).json({ message: 'Test added.', test_id: dbResult.insertId });
  } catch (err) {
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(404).json({ error: `Visit ID "${visit_id}" not found.` });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
