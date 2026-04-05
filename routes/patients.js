// routes/patients.js
const express = require('express');
const router  = express.Router();
const db      = require('../db');

function calcAge(dob) {
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

// POST /patients — register new patient
router.post('/', async (req, res) => {
  const { patient_id, name, dob, blood_group, gender } = req.body;
  if (!patient_id || !name || !dob) {
    return res.status(400).json({ error: 'patient_id, name, and dob are required.' });
  }
  const age = calcAge(dob);
  try {
    await db.execute(
      `INSERT INTO Patient (patient_id, name, age, dob, blood_group, gender) VALUES (?, ?, ?, ?, ?, ?)`,
      [patient_id, name, age, dob, blood_group || null, gender || null]
    );
    res.status(201).json({ message: 'Patient added successfully.', patient_id, age });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: `Patient ID "${patient_id}" already exists.` });
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

// PUT /patients/:patient_id — update patient profile
router.put('/:patient_id', async (req, res) => {
  const { patient_id } = req.params;
  const { name, dob, blood_group, gender } = req.body;
  if (!name || !dob) return res.status(400).json({ error: 'Name and DOB are required.' });
  const age = calcAge(dob);
  try {
    const [result] = await db.execute(
      `UPDATE Patient SET name=?, age=?, dob=?, blood_group=?, gender=? WHERE patient_id=?`,
      [name, age, dob, blood_group || null, gender || null, patient_id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Patient not found.' });
    res.json({ message: 'Profile updated.', age });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;