// routes/history.js
// Handles: GET /history/:patient_id  →  full patient history using SQL JOINs

const express = require('express');
const router  = express.Router();
const db      = require('../db');

// GET /history/:patient_id
router.get('/:patient_id', async (req, res) => {
  const { patient_id } = req.params;

  try {
    // ── 1. Patient details ──────────────────────────────────────────────────
    const [patients] = await db.execute(
      `SELECT * FROM Patient WHERE patient_id = ?`,
      [patient_id]
    );

    if (patients.length === 0) {
      return res.status(404).json({ error: `No patient found with ID "${patient_id}".` });
    }

    const patient = patients[0];

    // ── 2. All visits for this patient ─────────────────────────────────────
    const [visits] = await db.execute(
      `SELECT * FROM Visit WHERE patient_id = ? ORDER BY date DESC`,
      [patient_id]
    );

    // ── 3. For each visit, fetch diagnoses, prescriptions, and tests ────────
    //    We use a single JOIN query for each category and group by visit_id in JS.

    // All diagnoses linked to this patient's visits
    const [diagnoses] = await db.execute(
      `SELECT d.*, v.patient_id
       FROM Diagnosis d
       JOIN Visit v ON d.visit_id = v.visit_id
       WHERE v.patient_id = ?`,
      [patient_id]
    );

    // All prescriptions linked to this patient's visits
    const [prescriptions] = await db.execute(
      `SELECT p.*, v.patient_id
       FROM Prescription p
       JOIN Visit v ON p.visit_id = v.visit_id
       WHERE v.patient_id = ?`,
      [patient_id]
    );

    // All tests linked to this patient's visits
    const [tests] = await db.execute(
      `SELECT t.*, v.patient_id
       FROM Test t
       JOIN Visit v ON t.visit_id = v.visit_id
       WHERE v.patient_id = ?`,
      [patient_id]
    );

    // ── 4. Surgeries (linked directly to patient) ───────────────────────────
    const [surgeries] = await db.execute(
      `SELECT * FROM Surgery WHERE patient_id = ? ORDER BY date DESC`,
      [patient_id]
    );

    // ── 5. Accidents (linked directly to patient) ───────────────────────────
    const [accidents] = await db.execute(
      `SELECT * FROM Accident WHERE patient_id = ? ORDER BY date DESC`,
      [patient_id]
    );

    // ── 6. Chronic conditions (linked directly to patient) ──────────────────
    const [conditions] = await db.execute(
      `SELECT * FROM \`Condition\` WHERE patient_id = ?`,
      [patient_id]
    );

    // ── 7. Assemble structured response ─────────────────────────────────────
    // Attach diagnosis / prescription / test arrays to each visit object
    const visitsWithDetails = visits.map(visit => ({
      ...visit,
      diagnoses:     diagnoses.filter(d => d.visit_id === visit.visit_id),
      prescriptions: prescriptions.filter(p => p.visit_id === visit.visit_id),
      tests:         tests.filter(t => t.visit_id === visit.visit_id)
    }));

    res.json({
      patient,
      visits:     visitsWithDetails,
      surgeries,
      accidents,
      conditions
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error.' });
  }
});

module.exports = router;
