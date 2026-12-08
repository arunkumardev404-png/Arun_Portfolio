import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LucideArrowRight, LucideCheck } from '@lucide/angular';
import { MotionService } from '../../core/motion.service';
import { SERVICES } from '../../data/portfolio.data';

@Component({
  selector: 'app-services',
  imports: [LucideArrowRight, LucideCheck],
  template: `
    <section id="services" class="branch forked independent ends shell" aria-labelledby="services-title">
      <svg class="bend back" viewBox="0 0 48 60" preserveAspectRatio="none" aria-hidden="true"><path d="M38 0C38 30 14 30 14 60"/></svg>
      <header class="heading"><h2 id="services-title">Choose a path. Shape the build.</h2><p>A compact service system for products, presence and growth.</p></header>
      <div class="services">
        <div class="service-list" role="group" aria-label="Services">
          @for (service of services; track service.id) {
            <button type="button" [attr.aria-pressed]="selectedId() === service.id" (click)="selectedId.set(service.id)">{{ service.title }}</button>
          }
        </div>
        <article class="service-detail" aria-live="polite">
          @for (service of [selected()]; track service.id) {
            <div class="swap">
              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>
              <ul>@for (item of service.deliverables; track item) { <li><svg lucideCheck aria-hidden="true"></svg>{{ item }}</li> }</ul>
            </div>
          }
          <button class="button button-solid" type="button" (click)="motion.scrollTo('contact')">Request a project quote <svg lucideArrowRight aria-hidden="true"></svg></button>
        </article>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicesComponent {
  readonly services = SERVICES;
  readonly selectedId = signal(SERVICES[0].id);
  readonly selected = computed(() => SERVICES.find(service => service.id === this.selectedId()) ?? SERVICES[0]);
  readonly motion = inject(MotionService);
}
