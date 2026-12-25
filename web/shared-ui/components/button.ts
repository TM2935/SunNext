import { Component, input } from '@angular/core';

@Component({
  selector: 'sn-button',
  template: `<button [type]="type()" [disabled]="disabled()" [class]="variant()"><ng-content /></button>`,
  styles: `button{font:inherit;font-weight:600;padding:.6rem 1.1rem;border-radius:6px;border:2px solid var(--ink);cursor:pointer}
    .primary{background:var(--sun);color:#1c2430} .secondary{background:transparent;color:var(--ink)}
    button:disabled{opacity:.5;cursor:not-allowed}`,
})
export class ButtonComponent {
  type = input<'button' | 'submit'>('button');
  variant = input<'primary' | 'secondary'>('primary');
  disabled = input(false);
}
