import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { SessionSyncService } from './session-sync.service';

@Injectable({
  providedIn: 'root',
})
export class SessionTimeoutService {
  constructor(
    private readonly sessionSync: SessionSyncService,
    private readonly router: Router,
  ) {}

  initialize(expiresAt: string): void {
    this.sessionSync.setTokenExpiry(expiresAt);
  }

  clearSession(): void {
    this.sessionSync.clear();
    this.router.navigate(['/login']);
  }
}
