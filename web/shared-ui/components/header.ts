import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sn-header', imports: [RouterLink],
  template: `<header><a class="brand" routerLink="/">{{ title() }}</a>
    <nav><a routerLink="/account">Account</a><a routerLink="/login">Log in</a></nav></header>`,
  styles: `header{display:flex;justify-content:space-between;padding:1rem 1.25rem;border-bottom:3px solid var(--sun)}
    a{color:inherit;text-decoration:none} nav{display:flex;gap:1rem} .brand{font-weight:700;font-size:1.25rem}`,
})
export class HeaderComponent { title = input('SunNext'); }
