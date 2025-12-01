import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'property-estimate',
  password: 'Dakshata',
  port: 5432,
});

export default pool;