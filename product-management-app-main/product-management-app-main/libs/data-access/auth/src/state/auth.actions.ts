import { LoginRequest } from '@app/shared';

export class Login {
  static readonly type = '[Auth] Login';
  constructor(public readonly payload: LoginRequest) {}
}

export class Logout {
  static readonly type = '[Auth] Logout';
}
