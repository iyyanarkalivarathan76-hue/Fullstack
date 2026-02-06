import { Injectable } from '@angular/core';

import { SessionTimeoutConstants } from './session-timeout.constants';

@Injectable({
  providedIn: 'root',
})
export class SessionSyncService {
  setTokenExpiry(expiresAt: string): void {
    localStorage.setItem(SessionTimeoutConstants.tokenExpiryKey, expiresAt);
  }

  getTokenExpiry(): string | null {
    return localStorage.getItem(SessionTimeoutConstants.tokenExpiryKey);
  }

  clear(): void {
    localStorage.removeItem(SessionTimeoutConstants.tokenExpiryKey);
  }
}
