import pg from 'pg'

let pool

export function databaseOptions() {
  if (!process.env.DATABASE_URL) {
    throw Object.assign(new Error('DATABASE_URL is not set.'), { code: 'DATABASE_NOT_CONFIGURED' })
  }
  const url = new URL(process.env.DATABASE_URL)
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  // The driver lets these URL settings replace the certificate check below.
  for (const name of ['sslmode', 'sslrootcert', 'sslcert', 'sslkey']) url.searchParams.delete(name)
  const ca = process.env.DATABASE_SSL_CA?.replaceAll('\\n', '\n')
  return {
    connectionString: url.href,
    ssl: local ? false : { rejectUnauthorized: true, ...(ca ? { ca } : {}) },
    connectionTimeoutMillis: 10_000,
  }
}

// Always pass values separately: query('... WHERE id = $1', [id])
export async function query(text, values) {
  if (!pool) {
    pool = new pg.Pool({ ...databaseOptions(), max: 5 })
    pool.on('error', error => console.error('Database connection lost:', error.message))
  }
  return (await pool.query(text, values)).rows
}
