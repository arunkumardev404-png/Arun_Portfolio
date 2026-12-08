import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCES } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience" class="branch shell" aria-labelledby="experience-title">
      <header class="heading"><h2 id="experience-title">Enterprise work, clearly connected.</h2><p>Complex interfaces made observable, usable and dependable.</p></header>
      @for (item of experiences; track item.company) {
        <article class="release">
          <div>
            <h3>{{ item.company }}</h3>
            <p class="tag">{{ item.period }}</p>
            <p class="role">{{ item.role }}</p>
            <p class="muted">{{ item.summary }}</p>
          </div>
          <div>
            <ul class="initiatives" aria-label="Initiatives at {{ item.company }}">@for (initiative of item.initiatives; track initiative) { <li>{{ initiative }}</li> }</ul>
            <ul class="pills" aria-label="Capabilities used at {{ item.company }}">@for (skill of item.capabilities; track skill) { <li>{{ skill }}</li> }</ul>
          </div>
        </article>
      }
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceComponent { readonly experiences = EXPERIENCES; }
