import { Injectable } from '@angular/core';

import { LoggingService } from './services/logging.service';

@Injectable({
  providedIn: 'root',
})
export class UserTelemetryService {
  constructor(private readonly logger: LoggingService) {}

  trackPageView(pageName: string): void {
    this.logger.logTrace('page-view', { pageName });
  }
}
