import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoggingService {
  logTrace(message: string, data?: unknown): void {
    console.log('[trace]', message, data ?? '');
  }

  logError(message: string, error?: unknown): void {
    console.error('[error]', message, error ?? '');
  }
}
