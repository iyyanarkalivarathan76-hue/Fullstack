import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SpinnerService } from './spinner.service';

@Component({
  selector: 'app-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="spinner-backdrop" *ngIf="spinner.loading$ | async">
      <div class="spinner"></div>
    </div>
  `,
  styles: [
    `
      .spinner-backdrop {
        position: fixed;
        inset: 0;
        display: grid;
        place-items: center;
        background: rgba(15, 23, 42, 0.2);
        z-index: 1000;
      }
      .spinner {
        width: 40px;
        height: 40px;
        border-radius: 999px;
        border: 4px solid #e2e8f0;
        border-top-color: #0f172a;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpinnerComponent {
  constructor(public readonly spinner: SpinnerService) {}
}
