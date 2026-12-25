import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'sn-input',
  standalone: true,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => InputComponent), multi: true }],
  template: `<label>{{ label() }}
    <input [type]="type()" [value]="value()" [disabled]="disabled()"
      (input)="update($any($event.target).value)" (blur)="touched()" /></label>`,
  styles: `label{display:grid;gap:.3rem;margin-bottom:.9rem}
    input{font:inherit;padding:.6rem;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--ink)}`,
})
export class InputComponent implements ControlValueAccessor {
  label = input.required<string>();
  type = input('text');
  value = signal('');
  disabled = signal(false);
  private changed: (v: string) => void = () => { };
  touched: () => void = () => { };

  update(v: string) { this.value.set(v); this.changed(v); }
  writeValue(v: string | null) { this.value.set(v ?? ''); }
  registerOnChange(fn: (v: string) => void) { this.changed = fn; }
  registerOnTouched(fn: () => void) { this.touched = fn; }
  setDisabledState(d: boolean) { this.disabled.set(d); }
}
