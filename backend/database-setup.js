const sqlite3 = require('sqlite3').verbose();

// This will create the database file if it doesn't exist
const db = new sqlite3.Database('./consultations.db', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
    }
});

const createTableSql = `
CREATE TABLE IF NOT EXISTS consultations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    consultation_type TEXT,
    message TEXT,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`;

db.run(createTableSql, (err) => {
    if (err) {
        return console.error('Error creating table', err.message);
    }
    console.log('Consultations table created or already exists.');
    db.close();
});