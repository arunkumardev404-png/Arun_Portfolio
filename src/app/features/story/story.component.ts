import { ChangeDetectionStrategy, Component } from '@angular/core';
import { InViewDirective } from '../../shared/in-view.directive';

@Component({
  selector: 'app-story',
  imports: [InViewDirective],
  template: `
    <section id="story" class="branch shell" aria-labelledby="story-title">
      <header class="heading">
        <h2 id="story-title">Rooted in agriculture. Built through persistence.</h2>
        <p>Raised in an agricultural family, Arun became a first-generation engineering graduate and built his career through curiosity, persistence and ownership.</p>
      </header>

      <svg class="field" appInView viewBox="0 0 1000 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle class="sun" cx="700" cy="52" r="30"/>
        <path class="soil" d="M0 100H1000M0 142H1000"/>
        @for (plant of plants; track $index) {
          <g [attr.transform]="'translate(' + plant.x + ' ' + plant.y + ') scale(' + plant.s + ')'">
            <path class="sprout" [style.--d]="plant.d + 's'" d="M0 0C-2 -22 -12 -34 -22 -40M0 0C0 -28 2 -42 6 -54M0 0C3 -18 13 -28 24 -32"/>
          </g>
        }
      </svg>

      <ol class="journey" aria-label="Arun's journey">
        <li><b>Agricultural roots</b><span>Paddy · Banana</span></li>
        <li><b>First-generation graduate</b><span>B.E. Computer Science</span></li>
        <li><b>Angular engineer</b><span>Enterprise front end</span></li>
        <li><b>Independent builder</b><span>Products · Creative systems</span></li>
      </ol>

      <article class="education">
        <h3>B.E. Computer Science and Engineering</h3>
        <p>Francis Xavier Engineering College</p>
        <p class="small">Tirunelveli, Tamil Nadu · 2018–2022</p>
      </article>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StoryComponent {
  // Two planted rows; the near row is larger.
  readonly plants = [
    ...Array.from({ length: 22 }, (_, i) => ({ x: 24 + i * 45, y: 100, s: .72, d: (i % 7) * .12 })),
    ...Array.from({ length: 17 }, (_, i) => ({ x: 40 + i * 58, y: 142, s: .9, d: (i % 5) * .15 }))
  ];
}
