import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideAward } from '@lucide/angular';
import { RECOGNITION } from '../../data/portfolio.data';

@Component({
  selector: 'app-recognition',
  imports: [LucideAward],
  template: `
    <section class="branch tight shell" aria-labelledby="recognition-title">
      <header class="heading"><h2 id="recognition-title">Trust, earned in the work.</h2></header>
      <ul class="awards">
        @for (award of awards; track award.title) {
          <li>
            <svg lucideAward aria-hidden="true"></svg>
            <div><h3>{{ award.title }}</h3><p>{{ award.statement }}</p></div>
            <p class="award-from"><b>{{ award.year }}</b> {{ award.organisation }}</p>
          </li>
        }
      </ul>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecognitionComponent { readonly awards = RECOGNITION; }
