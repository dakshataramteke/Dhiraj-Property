// models/contactModel.js
import pool from '../config/db.js'// assuming you have a db config

const createContact = async ({ name, email, phone, message }) => {
  const result = await pool.query(
    'INSERT INTO contact (name, email, phone, message) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, phone, message]
  );
  return result.rows[0];
};

export default createContact ;