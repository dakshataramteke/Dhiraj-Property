import pool from '../config/db.js';

const valueRequestProperty = async ({ name, email,address, type, message }) => {
  const result = await pool.query(
    'INSERT INTO valuationrequest (name, email,address, type, message) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [name, email,address,type, message]
  );
  return result.rows[0];
};

export default valueRequestProperty;