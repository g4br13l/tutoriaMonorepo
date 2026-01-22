import { sql } from 'drizzle-orm'
import type { DbT } from '../schema/dbTables'



/**
 * Creates the set_updated_at() PostgreSQL function.
 * This function updates the "updated_at" field with the current timestamp on each row modification.
 */
export async function createSetUpdatedAtFunction(db: DbT) {
  await db.execute(sql`
    CREATE OR REPLACE FUNCTION set_updated_at()
    RETURNS trigger AS $$
    BEGIN
      NEW.updated_at = now();
      RETURN NEW;
    END;
    $$ LANGUAGE plpgsql;
  `)
}



/**
 * Creates a trigger for a specific table to automatically update the updated_at field.
 * @param db - Drizzle database instance
 * @param tableName - Name of the table to add the trigger to
 */
export async function createSetUpdatedAtTrigger(
  db: DbT,
  tableName: string,
) {
  const triggerName = `set_${tableName}_updated_at`

  await db.execute(sql`
    DROP TRIGGER IF EXISTS ${sql.identifier(triggerName)} ON ${sql.identifier(tableName)};
  `)

  await db.execute(sql`
    CREATE TRIGGER ${sql.identifier(triggerName)}
    BEFORE UPDATE ON ${sql.identifier(tableName)}
    FOR EACH ROW
    EXECUTE FUNCTION set_updated_at();
  `)
}



/**
 * Sets up the set_updated_at function and triggers for all tables that have an updated_at column.
 * Call this after running Drizzle migrations.
 *
 * @param db - Drizzle database instance
 * @param tableNames - Optional array of table names. If not provided, uses default list.
 */
export async function setupUpdatedAtTriggers(
  db: DbT,
  tableNames: string[],
) {

  await createSetUpdatedAtFunction(db) // Create the function first
  // Create triggers for each table
  for (const tableName of tableNames) {
    await createSetUpdatedAtTrigger(db, tableName)
  }
}
