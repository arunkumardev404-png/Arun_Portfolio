import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-angular-rail',
  template: `
    <section class="branch shell" aria-labelledby="version-title">
      <header class="heading"><h2 id="version-title">Built across Angular’s evolution.</h2><p>Professional delivery is highlighted. Other releases provide ecosystem context.</p></header>
      <ol class="versions">
        @for (version of versions; track version.number) {
          <li [class.professional]="version.professional">
            <span class="version-dot">{{ version.number }}</span>
            <b>{{ version.professional ? 'Built with' : 'Context' }}</b>
            @if (version.current) { <small>This site</small> }
          </li>
        }
      </ol>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AngularRailComponent {
  readonly versions = [
    { number: 16, professional: false, current: false }, { number: 17, professional: true, current: false },
    { number: 18, professional: false, current: false }, { number: 19, professional: true, current: false },
    { number: 20, professional: false, current: false }, { number: 21, professional: true, current: true },
    { number: 22, professional: false, current: false }
  ] as const;
}
