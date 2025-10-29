const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

// Connect to PostgreSQL
const pool = new Pool({
  user: 'me',
  host: 'localhost',
  database: 'api',
  password: 'localdb123',
  port: 5432,
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
  res.json({ info: 'Node.js, Express, and Postgres API' });
});

// Test route to check DB
app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS time');
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database connection failed' });
  }
});

// Start the server
app.listen(port, () => console.log(`App running on port ${port}`));
