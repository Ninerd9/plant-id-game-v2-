require('dotenv').config();
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(compression());
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '30d', immutable: true }));

// Database setup
const dbPath = process.env.DATABASE_PATH || './leaderboard.db';
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to the leaderboard database.');
});

// SQLite pragmas and index
db.serialize(() => {
    db.run('PRAGMA journal_mode=WAL');
    db.run('PRAGMA synchronous=NORMAL');
    db.run('PRAGMA foreign_keys=ON');
});

// Create scores table if it doesn't exist
db.run(`CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    score INTEGER NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)`, (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Scores table is ready.');
});

db.run('CREATE INDEX IF NOT EXISTS idx_scores_score ON scores(score)');


// API Endpoints
const scoreLimiter = rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000),
    max: Number(process.env.RATE_LIMIT_MAX || 30)
});

app.post('/api/scores', scoreLimiter, (req, res) => {
    const { name, score } = req.body;
    const trimmedName = typeof name === 'string' ? name.trim() : '';
    const parsedScore = Number.parseInt(score, 10);

    const isValidName = trimmedName.length > 0 && trimmedName.length <= 32;
    const isValidScore = Number.isInteger(parsedScore) && parsedScore >= 0 && parsedScore <= 1000000;

    if (!isValidName || !isValidScore) {
        return res.status(400).json({ error: 'Invalid name or score' });
    }

    const stmt = db.prepare('INSERT INTO scores (name, score) VALUES (?, ?)');
    stmt.run(trimmedName, parsedScore, function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID });
    });
    stmt.finalize();
});

app.get('/api/leaderboard', (req, res) => {
    db.all('SELECT name, score FROM scores ORDER BY score DESC LIMIT 10', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});


// Start the server
const server = app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

// Graceful shutdown
function shutdown() {
    console.log('Shutting down server...');
    server.close(() => {
        db.close((err) => {
            if (err) {
                console.error('Error closing database:', err.message);
            }
            process.exit(0);
        });
    });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);