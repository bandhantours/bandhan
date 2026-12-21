import { handleSchedule } from "@vercel/schedules";
import { getSql, isDbConfigured } from "@/lib/db";

/**
 * Keeps the Neon database awake.
 *
 * Neon suspends an idle compute after about 5 minutes, and the first visitor
 * afterwards waits for it to start up again. A Vercel Schedule (see
 * vercel.json) calls this private function every 4 minutes so the database
 * never goes idle long enough to sleep. Only Vercel's scheduler can invoke it.
 */
export const POST = handleSchedule(async () => {
  if (!isDbConfigured()) return;
  const sql = getSql();
  await sql`SELECT 1`;
});
