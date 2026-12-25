import { Component, ElementRef, input, viewChild } from '@angular/core';
import { ButtonComponent } from './button';

@Component({
  selector: 'sn-dialog', imports: [ButtonComponent],
  template: `<dialog #box><h2>{{ title() }}</h2><ng-content />
    <sn-button variant="secondary" (click)="close()">Close</sn-button></dialog>`,
  styles: `dialog{border:1px solid var(--line);border-radius:10px;padding:1.5rem;width:min(90vw,26rem);background:var(--bg);color:var(--ink)}
    dialog::backdrop{background:rgb(0 0 0/.5)}`,
})
export class DialogComponent {
  title = input.required<string>();
  private box = viewChild.required<ElementRef<HTMLDialogElement>>('box');
  open() { this.box().nativeElement.showModal(); }
  close() { this.box().nativeElement.close(); }
}
