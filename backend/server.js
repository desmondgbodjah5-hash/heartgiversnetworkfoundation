const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 3000;
const DB_PATH = './consultations.db';

// --- Middleware ---
// Enable Cross-Origin Resource Sharing (CORS) for all routes
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());
// Parse URL-encoded data (from standard HTML forms)
app.use(express.urlencoded({ extended: true }));

// --- API Endpoint for Form Submission ---
app.post('/api/submit-consultation', (req, res) => {
    const { name, email, phone, type, message } = req.body;

    // Basic server-side validation
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and Email are required fields.' });
    }

    const db = new sqlite3.Database(DB_PATH, (err) => {
        if (err) {
            return res.status(500).json({ error: 'Could not connect to the database.' });
        }
    });

    const sql = `INSERT INTO consultations (name, email, phone, consultation_type, message) VALUES (?, ?, ?, ?, ?)`;
    const params = [name, email, phone, type, message];

    db.run(sql, params, function (err) {
        if (err) {
            db.close();
            return res.status(500).json({ error: 'Failed to save the consultation request.' });
        }
        db.close();
        res.status(201).json({
            message: 'Your consultation request has been submitted successfully!',
            id: this.lastID
        });
    });
});

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Listening for consultation form submissions...');
});