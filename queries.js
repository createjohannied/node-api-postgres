const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: Number(process.env.PGPORT),
});

// keep your existing handlers below (unchanged)
const displayHome = (req, res) => res.json({ info: 'Node.js, Express, and Postgres API' });
/* getUsers, getUserById, createUser, updateUser, deleteUser ... */

module.exports = { displayHome, getUsers, getUserById, createUser, updateUser, deleteUser };
