import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import * as dotenv from "dotenv";


dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,  
  ssl: {
    rejectUnauthorized: false,  
  },
});

pool.connect()
  .then(client => {
    console.log('Connected to Neon Database successfully!');
    client.release();  
  })
  .catch(err => {
    console.error('Error connecting to the Neon database', err);
    process.exit(1);
  });

export const db = drizzle(pool, { schema });
