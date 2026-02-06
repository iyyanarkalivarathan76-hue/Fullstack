import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';

import { Login, AuthState } from '@app/data-access/auth';
import { LoginRequest } from '@app/shared';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <h2>Login</h2>
      <form (ngSubmit)="onLogin()" #loginForm="ngForm">
        <div>
          <label for="userName">Username:</label>
          <input 
            type="text" 
            id="userName" 
            name="userName"
            [(ngModel)]="loginRequest.username" 
            required
            placeholder="testuser1"
          />
        </div>
        <div>
          <label for="password">Password:</label>
          <input 
            type="password" 
            id="password" 
            name="password"
            [(ngModel)]="loginRequest.password" 
            required
            placeholder="Test@1234"
          />
        </div>
        <button type="submit" [disabled]="loginForm.invalid || (isLogging$ | async)">
          {{ (isLogging$ | async) ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      
      <div *ngIf="(loginError$ | async) as error" class="error">
        {{ error }}
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      max-width: 400px;
      margin: 50px auto;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    
    .login-container div {
      margin-bottom: 15px;
    }
    
    label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    
    input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
      box-sizing: border-box;
    }
    
    button {
      width: 100%;
      padding: 10px;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }
    
    button:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
    
    .error {
      color: red;
      margin-top: 10px;
    }
    
    .success {
      color: green;
      margin-top: 10px;
    }
  `]
})
export class LoginComponent {
  loginRequest: LoginRequest = {
    username: 'testuser1',
    password: 'Test@1234',
  };

  private readonly store = inject(Store);
  isLogging$ = this.store.select(AuthState.loading);
  loginError$ = this.store.select(AuthState.error);

  constructor(
    private readonly router: Router,
  ) {}

  onLogin(): void {
    this.store.dispatch(new Login(this.loginRequest)).subscribe(() => {
      const isAuthenticated = this.store.selectSnapshot(AuthState.isAuthenticated);
      if (isAuthenticated) {
        this.router.navigate(['/products']);
      }
    });
  }
}