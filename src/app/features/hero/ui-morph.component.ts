import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { LucideAward, LucideCheck, LucideDownload, LucideMousePointer2, LucidePause, LucidePlay, LucideSearch } from '@lucide/angular';
import { MotionService } from '../../core/motion.service';

const STATES = ['logo', 'button', 'field', 'loader', 'success', 'card', 'chart', 'palette', 'toast'] as const;

@Component({
  selector: 'app-ui-morph',
  imports: [LucideAward, LucideCheck, LucideDownload, LucideMousePointer2, LucidePause, LucidePlay, LucideSearch],
  template: `
    <section class="morph shell" aria-labelledby="morph-title">
      <div class="morph-head">
        <h2 id="morph-title">Interfaces that move with the work.</h2>
        @if (!motion.reduced()) {
          <button type="button" class="morph-toggle" (click)="paused.set(!paused())" [attr.aria-label]="paused() ? 'Play animation' : 'Pause animation'">
            @if (paused()) { <svg lucidePlay aria-hidden="true"></svg> } @else { <svg lucidePause aria-hidden="true"></svg> }
          </button>
        }
      </div>
      <p class="sr-only">An animation of one interface element changing from a button to a search field, a loader, a work card, an Angular version chart, a service menu and an award notice.</p>
      <div class="stage" [attr.data-state]="state()" aria-hidden="true">
        <div class="shape">
          <div class="layer l-logo">AK</div>
          <div class="layer l-button"><svg lucideDownload></svg> Download résumé</div>
          <div class="layer l-field"><svg lucideSearch></svg><span class="typed">Angular developer</span></div>
          <div class="layer l-loader"><i></i></div>
          <div class="layer l-success"><svg lucideCheck></svg> Open to opportunities</div>
          <div class="layer l-card">
            <b>Xtract.io</b><small>Software Developer</small>
            <span>Enterprise Agentic AI Platform</span><span>Document Automation Interface</span><span>Multi-Agent Workflow System</span>
          </div>
          <div class="layer l-chart">
            <b>Angular versions shipped</b>
            <div class="bars"><i style="--h: .55"><em>17</em></i><i style="--h: .78"><em>19</em></i><i style="--h: 1"><em>21</em></i></div>
          </div>
          <div class="layer l-palette">
            <small>What do you need?</small>
            <span>SaaS MVP Development</span><span>Angular Applications</span><span>Dashboards &amp; Admin Portals</span>
          </div>
          <div class="layer l-toast"><svg lucideAward></svg><span><b>3 professional awards</b><small>Xtract.io · Mobius</small></span></div>
        </div>
        <svg lucideMousePointer2 class="cursor"></svg>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiMorphComponent {
  readonly motion = inject(MotionService);
  readonly paused = signal(false);
  readonly state = signal<(typeof STATES)[number]>('logo');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (this.motion.reduced()) { this.state.set('card'); return; }
      let visible = false;
      let index = 0;
      const observer = typeof IntersectionObserver === 'undefined' ? null
        : new IntersectionObserver(([entry]) => visible = entry.isIntersecting, { threshold: .3 });
      observer?.observe(host);
      const timer = setInterval(() => {
        if (!visible || this.paused() || this.motion.reduced() || document.hidden) return;
        index = (index + 1) % STATES.length;
        this.state.set(STATES[index]);
      }, 1700);
      destroyRef.onDestroy(() => { clearInterval(timer); observer?.disconnect(); });
    });
  }
}
