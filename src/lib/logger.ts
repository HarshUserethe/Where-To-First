import 'server-only';

type LogLevel = 'info' | 'warn' | 'error';

type LogContext = Record<string, unknown>;

function write(level: LogLevel, message: string, context?: LogContext): void {
  const timestamp = new Date().toISOString();

  if (process.env.NODE_ENV === 'production') {
    const entry = {
      level,
      message,
      timestamp,
      ...(context ? { context } : {}),
    };
    const output = JSON.stringify(entry);

    if (level === 'error') {
      console.error(output);
    } else if (level === 'warn') {
      console.warn(output);
    } else {
      console.log(output);
    }
    return;
  }

  const output = `[${timestamp}] ${level.toUpperCase()} ${message}`;

  if (level === 'error') {
    console.error(output, context ?? '');
  } else if (level === 'warn') {
    console.warn(output, context ?? '');
  } else {
    console.log(output, context ?? '');
  }
}

export const logger = {
  info(message: string, context?: LogContext): void {
    write('info', message, context);
  },
  warn(message: string, context?: LogContext): void {
    write('warn', message, context);
  },
  error(message: string, context?: LogContext): void {
    write('error', message, context);
  },
};
