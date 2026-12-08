import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PROOF_STATS } from '../../data/portfolio.data';

@Component({
  selector: 'app-creative-growth',
  template: `
    <section id="creative" class="branch forked creative starts ends shell" aria-labelledby="creative-title">
      <svg class="bend out" viewBox="0 0 48 60" preserveAspectRatio="none" aria-hidden="true"><path d="M14 0C14 30 38 30 38 60"/></svg><svg class="bend back" viewBox="0 0 48 60" preserveAspectRatio="none" aria-hidden="true"><path d="M38 0C38 30 14 30 14 60"/></svg>
      <header class="heading"><h2 id="creative-title">Concepts made ready to move.</h2><p>Hands-on generative media capability for useful, intentional creative output.</p></header>

      <div class="pipeline" role="group" aria-label="Creative AI workflow" [style.--step]="stage()">
        @for (name of stages; track name; let i = $index) {
          <button type="button" [class.done]="i <= stage()" [attr.aria-pressed]="i === stage()" (click)="stage.set(i)">{{ name }}</button>
        }
      </div>
      <ul class="pills"><li>AI-assisted video generation</li><li>Image-to-video animation</li><li>Animated advertisements</li><li>Promotional content</li><li>Website motion assets</li><li>Generative-media prompting</li></ul>
      <p class="small tools">Hands-on tools: Google Gemini · Omni Flash · Grok</p>

      <div class="growth">
        <div>
          <h3>Strategy before the scroll.</h3>
          <p class="muted">Audience research, content pillars, hooks, calendars, community engagement and measurable iteration.</p>
          <p class="social"><span><strong>{{ stats[2].value }}</strong> LinkedIn followers</span><span><strong>{{ stats[3].value }}</strong> connections</span></p>
          <p class="small">LinkedIn · Instagram · YouTube · Facebook</p>
        </div>
        <ul class="pillars" aria-label="Content strategy capabilities">@for (item of pillars; track item) { <li>{{ item }}</li> }</ul>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreativeGrowthComponent {
  readonly stages = ['Brief', 'Concept', 'Generate', 'Edit', 'Deliver'] as const;
  readonly pillars = ['Audience research', 'Content pillars', 'Content calendars', 'Hooks & scripting', 'Multi-platform planning', 'Analytics & iteration'] as const;
  readonly stage = signal(2);
  readonly stats = PROOF_STATS;
}
