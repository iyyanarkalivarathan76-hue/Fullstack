import { ErrorHandler, Injectable } from '@angular/core';

import { LoggingService } from '@app/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(private readonly logger: LoggingService) {}

  handleError(error: unknown): void {
    this.logger.logError('global-error', error);
  }
}
