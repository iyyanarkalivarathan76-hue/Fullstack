
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SpinnerComponent } from '@app/core';


@Component({
  imports: [RouterModule, SpinnerComponent],
  selector: 'customer-portal-root',
  template: `
    <router-outlet></router-outlet>
    <app-spinner></app-spinner>
  `,
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'App';
}