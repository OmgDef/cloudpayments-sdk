import type { Logger } from '../types';

/** Console-based logger that prints request/response lifecycle to stderr. */
export class ConsoleLogger implements Logger {
  prefix: string;

  constructor(prefix: string = 'CloudPayments') {
    this.prefix = prefix;
  }

  request(method: string, url: string, _headers: Record<string, string>, body?: string): void {
    console.error(
      `[${this.prefix}] ${method} ${url}${body ? `\n  body: ${body}` : ''}`,
     );
  }

  response(method: string, url: string, status: number, duration: number): void {
    console.error(
      `[${this.prefix}] ${method} ${url} ${status} (${duration.toFixed(0)}ms)`,
     );
   }

  error(method: string, url: string, message: string): void {
    console.error(`[${this.prefix}] ${method} ${url} ERROR: ${message}`);
   }
}
