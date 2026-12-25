import { Component, inject, signal } from '@angular/core';
import { ApiService, ButtonComponent, DialogComponent, InputComponent, TableComponent } from '@shared';

@Component({
  imports: [ButtonComponent, DialogComponent, TableComponent],
  template: `<h1>SunNext</h1>
    <sn-table [columns]="columns" [rows]="rows()" />
    <p><sn-button (click)="check()">Check server</sn-button></p>
    <sn-button variant="secondary" (click)="about.open()">About</sn-button>
    <sn-dialog #about title="About SunNext"><p>Project setup is in place.</p></sn-dialog>`,
})
export class HomePage {
  private api = inject(ApiService);
  columns = [{ key: 'service', label: 'Service' }, { key: 'status', label: 'Status' }];
  rows = signal<Record<string, unknown>[]>([]);

  check() {
    this.api.get<{ status: string; database: string }>('/health').subscribe({
      next: r => this.rows.set([{ service: 'API', status: r.status }, { service: 'Database', status: r.database }]),
      error: () => this.rows.set([{ service: 'API', status: 'Unreachable. Start the backend.' }]),
    });
  }
}

@Component({
  imports: [InputComponent, ButtonComponent],
  template: `<h1>Log in</h1><sn-input label="Email" type="email" /><sn-input label="Password" type="password" />
    <sn-button [disabled]="true">Log in</sn-button><p>Login is not connected yet.</p>`,
})
export class LoginPage {}

@Component({ template: `<h1>Account</h1><p>You are logged in.</p>` })
export class AccountPage {}
