import type { Logger } from 'drizzle-orm/logger'



const colors = {
  reset: '\x1b[0m',
  cyan: '\x1b[36m',
  yellow: '\x1b[33m',
  green: '\x1b[32m',
  magenta: '\x1b[35m',
  dim: '\x1b[2m',
  bold: '\x1b[1m',
}


function formatSql(sql: string): string {
  const keywords = [
    'SELECT',
    'FROM',
    'WHERE',
    'INSERT',
    'INTO',
    'VALUES',
    'UPDATE',
    'SET',
    'DELETE',
    'JOIN',
    'LEFT',
    'RIGHT',
    'INNER',
    'OUTER',
    'ON',
    'AND',
    'OR',
    'ORDER BY',
    'GROUP BY',
    'HAVING',
    'LIMIT',
    'OFFSET',
    'RETURNING',
    'CREATE',
    'ALTER',
    'DROP',
    'TABLE',
    'INDEX',
    'TRUNCATE',
    'CASCADE',
    'RESTART',
    'IDENTITY',
    'DEFAULT',
    'NOT NULL',
    'PRIMARY KEY',
    'REFERENCES',
  ]

  let formatted = sql
  for (const keyword of keywords) {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi')
    formatted = formatted.replace(regex, `${colors.cyan}${keyword}${colors.reset}`)
  }

  // Highlight table/column names in quotes
  formatted = formatted.replace(/"([^"]+)"/g, `${colors.green}"$1"${colors.reset}`)

  // Highlight parameters ($1, $2, etc.)
  formatted = formatted.replace(/\$(\d+)/g, `${colors.yellow}$$$1${colors.reset}`)

  return formatted
}


function formatParams(params: unknown[]): string {
  if (params.length === 0) return ''

  const formatted = params.map((p, i) => {
    const value = typeof p === 'string' ? `"${p}"` : String(p)
    return `${colors.yellow}$${i + 1}${colors.reset}=${colors.magenta}${value}${colors.reset}`
  }).join(', ')

  return `\n  ${colors.dim}Params:${colors.reset} ${formatted}`
}


function logQuery(query: string, params: unknown[]): void {
  const timestamp = new Date().toISOString().slice(11, 23)
  const prefix = `${colors.dim}[${timestamp}]${colors.reset} ${colors.bold}SQL${colors.reset}`

  console.log(`${prefix} ${formatSql(query)}${formatParams(params)}\n`)
}


export const drizzleLogger: Logger = { logQuery }
