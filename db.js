// db.js
// Creates and exports a MySQL connection pool.
// A pool reuses connections instead of opening a new one on every request.

const mysql = require('mysql2');

const pool = mysql.createPool({
  host:     'localhost',   // Change if your MySQL runs elsewhere
  user:     'root',        // Your MySQL username
  password: 'Oo030506@',            // Your MySQL password
  database: 'hospital_db',
  waitForConnections: true,
  connectionLimit: 10,     // Max 10 simultaneous connections
  queueLimit: 0
});

// Export the promise-based version so we can use async/await
module.exports = pool.promise();
