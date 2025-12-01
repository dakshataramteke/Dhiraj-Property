import pool from "../config/db.js";

const buying = async ({ name, email, phone, location, type, message }) => {
 const phoneValue = phone === "" ? null : phone;
  const result = await pool.query(
    "INSERT INTO Buying (name, email,phone,location, type, message) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [name, email, phoneValue, location, type, message]
  );
  console.log(result.rows);
  return result.rows[0];
};

export default buying;
