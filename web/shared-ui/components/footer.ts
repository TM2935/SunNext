import { Component } from '@angular/core';

@Component({
  selector: 'sn-footer',
  template: `<footer>© {{ year }} SunNext</footer>`,
  styles: `footer{padding:1.25rem;border-top:1px solid var(--line);font-size:.875rem}`,
})
export class FooterComponent { year = new Date().getFullYear(); }
