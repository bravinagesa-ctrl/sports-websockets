import { sql } from "drizzle-orm";
import { db, pool } from "./db/db.js";
import { demoUsers } from "./db/schema.js";

try {
  await db.insert(demoUsers).values({ name: "Ada" });
  const rows = await db.select().from(demoUsers);
  console.log("demo_users:", rows);

  const version = await db.execute(sql`SELECT version()`);
  console.log("Postgres version:", version.rows[0].version);
} finally {
  await pool.end();
}
