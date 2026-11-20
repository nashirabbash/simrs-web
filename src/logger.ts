import { createIsomorphicFn } from '@tanstack/react-start'

type LogRecord = {
  level: 'debug' | 'info' | 'success' | 'warn' | 'error'
  event: string
  outcome: 'success' | 'failure' | 'pending' | 'skipped'
  requestId?: string
  submissionId?: string
  jobId?: string
  durationMs?: number
}

function serializeLog({
  level,
  event,
  outcome,
  requestId,
  submissionId,
  jobId,
  durationMs,
}: LogRecord) {
  return JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    event,
    outcome,
    requestId,
    submissionId,
    jobId,
    durationMs,
  })
}

export const log = createIsomorphicFn()
  .server((record: LogRecord) => {
    if (
      record.level === 'debug' &&
      process.env.NODE_ENV === 'production' &&
      process.env.LOG_DEBUG !== '1'
    ) {
      return
    }

    process.stdout.write(`${serializeLog(record)}\n`)
  })
  .client((record: LogRecord) => {
    if (!import.meta.env.DEV) return

    const method = record.level === 'success' ? 'info' : record.level
    console[method](serializeLog(record))
  })
