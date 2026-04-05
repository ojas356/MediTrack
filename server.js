// server.js
// Entry point for the Student Health Record Management System backend.

const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app = express();

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());                          // Allow cross-origin requests
app.use(express.json());                  // Parse JSON request bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve frontend files

// ── Routes ──────────────────────────────────────────────────────────────────
app.use('/patients',     require('./routes/patients'));
app.use('/visits',       require('./routes/visits'));
app.use('/diagnosis',    require('./routes/diagnosis'));
app.use('/prescription', require('./routes/prescription'));
app.use('/test',         require('./routes/test'));
app.use('/surgery',      require('./routes/surgery'));
app.use('/accident',     require('./routes/accident'));
app.use('/condition',    require('./routes/condition'));
app.use('/history',      require('./routes/history'));

// ── Start server ─────────────────────────────────────────────────────────────
const PORT = 6060;
app.listen(PORT, () => {
  console.log(`✅  Server running at http://localhost:${PORT}`);
  console.log(`   Open your browser and go to http://localhost:${PORT}`);
});
