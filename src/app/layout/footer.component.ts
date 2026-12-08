import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `<footer class="site-footer shell"><span class="brand-mark" aria-hidden="true"></span><p>Angular Product Engineer &amp; SaaS Builder</p><small>Designed as a connected system · {{ year }}</small></footer>`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent { readonly year = new Date().getFullYear(); }
