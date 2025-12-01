import pool from "../config/db.js";

const sellingProperty = async ({
  name,
  email,
  phone,
  address,
  type,
  message,
}) => {
  const phoneValue = phone === "" ? null : phone;
  const result = await pool.query(
    "INSERT INTO Selling (name, email,phone, address, type, message) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [name, email, phoneValue, address, type, message]
  );
  return result.rows[0];
};

export default sellingProperty;
