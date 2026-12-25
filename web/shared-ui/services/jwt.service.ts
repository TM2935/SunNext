
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class JwtService {
  private key = 'sunnext_token';

  get token(): string | null {
    return localStorage.getItem(this.key);
  }

  save(token: string): void {
    localStorage.setItem(this.key, token);
  }

  clear(): void {
    localStorage.removeItem(this.key);
  }

  /** Client-side expiry check only. Server must verify the signature. */
  isValid(): boolean {
    try {
      const token = this.token;

      if (!token) return false;

      const part = token.split('.')[1];

      if (!part) return false;

      const base64 = part
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const { exp } = JSON.parse(atob(base64));

      return typeof exp === 'number' && exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }
}
