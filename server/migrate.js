// Runs each new file in database/migrations once, in name order.
import fs from 'node:fs/promises'
import path from 'node:path'
import pg from 'pg'
import { databaseOptions } from './database.js'

const folder = path.join(import.meta.dirname, '../database/migrations')
const client = new pg.Client(databaseOptions())
await client.connect()

try {
  const files = (await fs.readdir(folder)).filter(name => name.endsWith('.sql')).sort()
  let applied = 0
  for (const file of files) {
    await client.query('BEGIN')
    // Only one computer can run migrations at a time.
    await client.query('SELECT pg_advisory_xact_lock(72656)')
    await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())')
    await client.query('ALTER TABLE schema_migrations ENABLE ROW LEVEL SECURITY')
    const done = await client.query('SELECT 1 FROM schema_migrations WHERE name = $1', [file])
    if (!done.rowCount) {
      await client.query(await fs.readFile(path.join(folder, file), 'utf8'))
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file])
      console.log(`Applied ${file}`)
      applied += 1
    }
    await client.query('COMMIT')
  }
  if (!applied) console.log('The database is already up to date.')
} catch (error) {
  await client.query('ROLLBACK').catch(() => {})
  console.error(`Migration failed and was undone: ${error.message}`)
  process.exitCode = 1
} finally {
  await client.end()
}
