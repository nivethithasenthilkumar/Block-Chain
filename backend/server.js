const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database Setup
const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    
    // Create Tables
    db.run(`CREATE TABLE IF NOT EXISTS workers (
      did TEXT PRIMARY KEY,
      fullName TEXT,
      phone TEXT,
      aadhaar TEXT,
      workerType TEXT,
      city TEXT,
      verified BOOLEAN DEFAULT 1,
      joinedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS records (
      id TEXT PRIMARY KEY,
      workerDid TEXT,
      employerId TEXT,
      jobType TEXT,
      duration TEXT,
      rating REAL,
      income INTEGER,
      issuedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      signature TEXT,
      FOREIGN KEY (workerDid) REFERENCES workers(did)
    )`);
  }
});

// Helper Function
const generateDID = () => {
    // Mock polygon DID format for visual consistency with design
    const hex = uuidv4().replace(/-/g, '').substring(0, 16);
    return `did:polygon:0x${hex}`;
};

// Route: Register Worker
app.post('/api/register', (req, res) => {
    const { fullName, phone, aadhaar, workerType, city } = req.body;
    
    if (!fullName || !phone || !aadhaar || !workerType) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const did = generateDID();
    
    db.run(`INSERT INTO workers (did, fullName, phone, aadhaar, workerType, city) VALUES (?, ?, ?, ?, ?, ?)`,
        [did, fullName, phone, aadhaar, workerType, city],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ message: 'Worker registered successfully', did });
        }
    );
});

// Route: Issue Work Record
app.post('/api/work-records', (req, res) => {
    const { workerDid, employerId, jobType, duration, rating, income } = req.body;
    
    if (!workerDid || !jobType || !rating) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = uuidv4();
    const signature = `0x${uuidv4().replace(/-/g, '')}signed`; // Mock blockchain signature

    db.run(`INSERT INTO records (id, workerDid, employerId, jobType, duration, rating, income, signature) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, workerDid, employerId, jobType, duration, rating, income, signature],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ message: 'Record issued successfully', id, signature });
        }
    );
});

// Route: Get Worker Profile (Passport)
app.get('/api/worker/:did', (req, res) => {
    const { did } = req.params;
    
    db.get(`SELECT * FROM workers WHERE did = ?`, [did], (err, worker) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!worker) return res.status(404).json({ error: 'Worker not found' });
        
        db.all(`SELECT * FROM records WHERE workerDid = ? ORDER BY issuedAt DESC`, [did], (err, records) => {
            if (err) return res.status(500).json({ error: err.message });
            
            // Calculate stats
            const totalRecords = records.length;
            const avgRating = records.length > 0 
                ? (records.reduce((sum, r) => sum + r.rating, 0) / records.length).toFixed(1) 
                : 0;
            const totalIncome = records.reduce((sum, r) => sum + r.income, 0);
            
            // For experience we just mock a calculation based on records length or static for preview
            const experienceMonths = totalRecords * 2 + 1; // dummy calc
            
            res.json({
                worker,
                stats: {
                    totalRecords,
                    avgRating,
                    totalIncome,
                    experienceMonths
                },
                records
            });
        });
    });
});

// Route: Get All Workers for Employer Dashboard
app.get('/api/workers', (req, res) => {
    db.all(`SELECT * FROM workers ORDER BY joinedAt DESC`, [], (err, workers) => {
        if (err) return res.status(500).json({ error: err.message });
        
        // We need to fetch stats for all, but for simplicity, let's just join or send without complex stats
        // Ideally we do a LEFT JOIN SUM/AVG but sqlite supports it.
        const query = `
          SELECT w.*, 
                 COUNT(r.id) as totalRecords, 
                 AVG(r.rating) as avgRating, 
                 SUM(r.income) as totalIncome 
          FROM workers w
          LEFT JOIN records r ON w.did = r.workerDid
          GROUP BY w.did
        `;
        db.all(query, [], (err, enrichedWorkers) => {
             if (err) return res.status(500).json({ error: err.message });
             res.json(enrichedWorkers);
        });
    });
});

app.listen(port, () => {
    console.log(`Backend server running at http://localhost:${port}`);
});
