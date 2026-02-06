import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig)
  .then(() => {
    const loader = document.getElementById('initial-loader');

    if (loader) {
      document.body.style.backgroundColor = 'transparent';
      loader.classList.remove('loader-visible');
      loader.classList.add('loader-hidden');
    }
  })
  .catch((err) => console.error(err));