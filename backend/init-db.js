const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'countries.db');

// Remove existing database if it exists
if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
}

const db = new sqlite3.Database(dbPath);

// Create table
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS countries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err);
    } else {
      console.log('Table created successfully');
    }
  });

  // Insert countries
  const countries = [
    'Albania', 'Andorra', 'Australia', 'Brazil', 'Belgium',
    'Canada', 'China', 'France', 'Germany', 'India',
    'Indonesia', 'Ireland', 'Italy', 'Japan', 'Kenya',
    'Luxembourg', 'Mexico', 'New Zealand', 'Nigeria', 'Portugal',
    'Russia', 'South Africa', 'South Korea', 'Spain', 'Sweden',
    'Thailand', 'Ukraine', 'United Kingdom', 'United States of America', 'Vietnam', 'Zambia'
  ];

  const stmt = db.prepare('INSERT INTO countries (name) VALUES (?)');
  
  countries.forEach(country => {
    stmt.run(country, (err) => {
      if (err) {
        console.error(`Error inserting ${country}:`, err);
      }
    });
  });

  stmt.finalize((err) => {
    if (err) {
      console.error('Error finalizing statement:', err);
    } else {
      console.log('Countries inserted successfully');
      console.log(`Database initialized with ${countries.length} countries`);
    }
    db.close();
  });
});

