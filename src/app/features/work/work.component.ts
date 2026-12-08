import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowUpRight } from '@lucide/angular';
import { MotionService } from '../../core/motion.service';
import { LINKS } from '../../data/portfolio.data';
import { InViewDirective } from '../../shared/in-view.directive';

@Component({
  selector: 'app-work',
  imports: [LucideArrowUpRight, InViewDirective],
  template: `
    <section id="work" class="branch forked independent starts shell" aria-labelledby="work-title">
      <svg class="bend out" viewBox="0 0 48 60" preserveAspectRatio="none" aria-hidden="true"><path d="M14 0C14 30 38 30 38 60"/></svg>
      <header class="heading"><h2 id="work-title">Architecture over theatre.</h2><p>Real systems explained through relationships, never fabricated screens.</p></header>

      <article class="system" appInView>
        <h3>Enterprise system map</h3>
        <ol class="flow" aria-label="Interface connects to state, services and data">
          <li>Angular UI</li><li>NgRx</li><li>API layer</li><li>Connected data</li>
        </ol>
        <ul class="pills"><li>Observable state</li><li>Human review</li><li>Audit visibility</li></ul>
      </article>

      <article class="sarvexture">
        <div class="sarvexture-name"><strong>Sarvexture</strong><span>Independent Digital Services Initiative</span></div>
        <div>
          <p>A digital-services platform for websites, applications, business software, dashboards, UI/UX, maintenance, hosting and intelligent solutions.</p>
          <p class="small">Owned by Arun and developed with AI-assisted tools.</p>
          <div class="actions">
            <a class="button" [href]="links.sarvexture" target="_blank" rel="noopener noreferrer">View live website <svg lucideArrowUpRight aria-hidden="true"></svg></a>
            <button class="link" type="button" (click)="motion.scrollTo('services')">Explore services</button>
            <button class="link" type="button" (click)="motion.scrollTo('contact')">Discuss a similar project</button>
          </div>
        </div>
      </article>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkComponent { readonly links = LINKS; readonly motion = inject(MotionService); }
