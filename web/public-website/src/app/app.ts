import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent, HeaderComponent } from '@shared';

@Component({
  selector: 'app-root', imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `<sn-header /><main><router-outlet /></main><sn-footer />`,
})
export class AppComponent {}
