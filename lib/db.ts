import mysql from "mysql2/promise"

let pool: mysql.Pool | null = null

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DATABASE_HOST || "localhost",
      port: Number.parseInt(process.env.DATABASE_PORT || "3306"),
      database: process.env.DATABASE_NAME || "asset_management_system",
      user: process.env.DATABASE_USER || "root",
      password: process.env.DATABASE_PASSWORD || "",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
    })
  }
  return pool
}

export async function query<T = any>(sql: string, params?: any[]): Promise<T> {
  const pool = getPool()
  // sanitize parameters: replace undefined with null to prevent mysql2 error
  const sanitizedParams = params?.map((p) => (p === undefined ? null : p))
  try {
    const [results] = await pool.execute(sql, sanitizedParams)
    return results as T
  } catch (err) {
    console.error(`[v0] DB query error: sql=${sql} params=${JSON.stringify(sanitizedParams)} error=`, err)
    throw err
  }
}

export async function queryOne<T = any>(sql: string, params?: any[]): Promise<T | null> {
  const results = await query<T[]>(sql, params)
  return results.length > 0 ? results[0] : null
}
