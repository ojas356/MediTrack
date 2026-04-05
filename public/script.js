// script.js
// Shared JavaScript for Add Patient and Add Visit pages.
// Uses the Fetch API to call the Express backend.

const API = '';  // Empty = same origin (http://localhost:3000)

// ── Utility: show an alert banner ──────────────────────────────────────────
function showAlert(el, message, type) {
  el.textContent  = message;
  el.className    = `alert alert-${type} show`;
}

// ── POST helper ─────────────────────────────────────────────────────────────
async function postData(endpoint, body) {
  const res  = await fetch(`${API}/${endpoint}`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(body)
  });
  const data = await res.json();
  return { ok: res.ok, data };
}

// ════════════════════════════════════════════════════════════════
//  ADD PATIENT  (add_patient.html)
// ════════════════════════════════════════════════════════════════

async function addPatient() {
  const alertEl = document.getElementById('alertPatient');
  const body = {
    patient_id:  document.getElementById('patient_id').value.trim(),
    name:        document.getElementById('name').value.trim(),
    age:         document.getElementById('age').value,
    blood_group: document.getElementById('blood_group').value
  };

  if (!body.patient_id || !body.name || !body.age) {
    showAlert(alertEl, 'Please fill in Student ID, Name, and Age.', 'error');
    return;
  }

  try {
    const { ok, data } = await postData('patients', body);
    if (ok) {
      showAlert(alertEl, `✅ Patient "${body.name}" added with ID: ${body.patient_id}`, 'success');
      // Clear form
      ['patient_id','name','age'].forEach(id => document.getElementById(id).value = '');
      document.getElementById('blood_group').value = '';
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch (err) {
    showAlert(alertEl, '❌ Could not connect to server.', 'error');
  }
}

// ── Add Surgery ─────────────────────────────────────────────────────────────
async function addSurgery() {
  const alertEl = document.getElementById('alertSurgery');
  const body = {
    patient_id:   document.getElementById('surg_patient_id').value.trim(),
    surgery_name: document.getElementById('surgery_name').value.trim(),
    date:         document.getElementById('surgery_date').value
  };

  if (!body.patient_id || !body.surgery_name || !body.date) {
    showAlert(alertEl, 'All fields are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('surgery', body);
    if (ok) {
      showAlert(alertEl, `✅ Surgery "${body.surgery_name}" added (ID: ${data.surgery_id})`, 'success');
      ['surg_patient_id','surgery_name','surgery_date'].forEach(id => document.getElementById(id).value = '');
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}

// ── Add Accident ─────────────────────────────────────────────────────────────
async function addAccident() {
  const alertEl = document.getElementById('alertAccident');
  const body = {
    patient_id:  document.getElementById('acc_patient_id').value.trim(),
    description: document.getElementById('acc_desc').value.trim(),
    date:        document.getElementById('acc_date').value
  };

  if (!body.patient_id || !body.description || !body.date) {
    showAlert(alertEl, 'All fields are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('accident', body);
    if (ok) {
      showAlert(alertEl, `✅ Accident record added (ID: ${data.accident_id})`, 'success');
      ['acc_patient_id','acc_desc','acc_date'].forEach(id => document.getElementById(id).value = '');
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}

// ── Add Condition ─────────────────────────────────────────────────────────────
async function addCondition() {
  const alertEl = document.getElementById('alertCondition');
  const body = {
    patient_id:     document.getElementById('cond_patient_id').value.trim(),
    condition_name: document.getElementById('condition_name').value.trim(),
    notes:          document.getElementById('cond_notes').value.trim()
  };

  if (!body.patient_id || !body.condition_name) {
    showAlert(alertEl, 'Patient ID and Condition Name are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('condition', body);
    if (ok) {
      showAlert(alertEl, `✅ Condition "${body.condition_name}" added (ID: ${data.condition_id})`, 'success');
      ['cond_patient_id','condition_name','cond_notes'].forEach(id => document.getElementById(id).value = '');
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}

// ════════════════════════════════════════════════════════════════
//  ADD VISIT  (add_visit.html)
// ════════════════════════════════════════════════════════════════

async function addVisit() {
  const alertEl = document.getElementById('alertVisit');
  const body = {
    patient_id: document.getElementById('visit_patient_id').value.trim(),
    date:       document.getElementById('visit_date').value,
    reason:     document.getElementById('visit_reason').value.trim()
  };

  if (!body.patient_id || !body.date) {
    showAlert(alertEl, 'Patient ID and Date are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('visits', body);
    if (ok) {
      showAlert(alertEl, `✅ Visit added successfully!`, 'success');
      // Show the new visit ID in a special box
      document.getElementById('newVisitId').textContent = data.visit_id;
      document.getElementById('visitIdBox').style.display = 'block';
      // Pre-fill visit ID in the sub-forms below
      ['diag_visit_id','presc_visit_id','test_visit_id'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = data.visit_id;
      });
      document.getElementById('visit_patient_id').value = '';
      document.getElementById('visit_date').value        = '';
      document.getElementById('visit_reason').value      = '';
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}

// ── Add Diagnosis ─────────────────────────────────────────────────────────────
async function addDiagnosis() {
  const alertEl = document.getElementById('alertDiag');
  const body = {
    visit_id: document.getElementById('diag_visit_id').value,
    illness:  document.getElementById('illness').value.trim(),
    notes:    document.getElementById('diag_notes').value.trim()
  };

  if (!body.visit_id || !body.illness) {
    showAlert(alertEl, 'Visit ID and Illness are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('diagnosis', body);
    if (ok) {
      showAlert(alertEl, `✅ Diagnosis "${body.illness}" added (ID: ${data.diagnosis_id})`, 'success');
      document.getElementById('illness').value    = '';
      document.getElementById('diag_notes').value = '';
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}

// ── Add Prescription ──────────────────────────────────────────────────────────
async function addPrescription() {
  const alertEl = document.getElementById('alertPresc');
  const body = {
    visit_id: document.getElementById('presc_visit_id').value,
    medicine: document.getElementById('medicine').value.trim(),
    dosage:   document.getElementById('dosage').value.trim()
  };

  if (!body.visit_id || !body.medicine) {
    showAlert(alertEl, 'Visit ID and Medicine are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('prescription', body);
    if (ok) {
      showAlert(alertEl, `✅ Prescription "${body.medicine}" added (ID: ${data.prescription_id})`, 'success');
      document.getElementById('medicine').value = '';
      document.getElementById('dosage').value   = '';
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}

// ── Add Test ──────────────────────────────────────────────────────────────────
async function addTest() {
  const alertEl = document.getElementById('alertTest');
  const body = {
    visit_id:  document.getElementById('test_visit_id').value,
    test_name: document.getElementById('test_name').value.trim(),
    result:    document.getElementById('test_result').value.trim()
  };

  if (!body.visit_id || !body.test_name) {
    showAlert(alertEl, 'Visit ID and Test Name are required.', 'error'); return;
  }

  try {
    const { ok, data } = await postData('test', body);
    if (ok) {
      showAlert(alertEl, `✅ Test "${body.test_name}" added (ID: ${data.test_id})`, 'success');
      document.getElementById('test_name').value   = '';
      document.getElementById('test_result').value = '';
    } else {
      showAlert(alertEl, `❌ ${data.error}`, 'error');
    }
  } catch { showAlert(alertEl, '❌ Could not connect to server.', 'error'); }
}
