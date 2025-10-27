const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const dbPath = path.join(__dirname, 'countries.db');
const db = new sqlite3.Database(dbPath);

// API Route: Search countries
app.get('/api/countries', (req, res) => {
  const searchTerm = req.query.search || '';
  
  // Case-insensitive search with partial matching
  const query = `
    SELECT name FROM countries 
    WHERE name LIKE ? 
    COLLATE NOCASE 
    ORDER BY name
  `;
  
  db.all(query, [`%${searchTerm}%`], (err, rows) => {
    if (err) {
      console.error('Database query error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    const countries = rows.map(row => row.name);
    res.json(countries);
  });
});

// API Route: Get all countries
app.get('/api/countries/all', (req, res) => {
  db.all('SELECT name FROM countries ORDER BY name', (err, rows) => {
    if (err) {
      console.error('Database query error:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    const countries = rows.map(row => row.name);
    res.json(countries);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

