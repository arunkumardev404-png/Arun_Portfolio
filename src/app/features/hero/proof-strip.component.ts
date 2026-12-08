import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { MotionService } from '../../core/motion.service';
import { PROOF_STATS } from '../../data/portfolio.data';

@Component({
  selector: 'app-proof-strip',
  template: `
    <ul class="proof shell" aria-label="Professional proof">
      @for (stat of stats; track stat.label) {
        <li><span class="sr-only">{{ stat.value }}</span><strong aria-hidden="true">{{ show(stat.value) }}</strong> {{ stat.label }}</li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProofStripComponent {
  readonly stats = PROOF_STATS;
  private readonly progress = signal(1);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    const motion = inject(MotionService);
    afterNextRender(() => {
      if (motion.reduced() || typeof IntersectionObserver === 'undefined') return;
      let frame = 0;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / 1400));
          this.progress.set(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, { threshold: .6 });
      observer.observe(host);
      destroyRef.onDestroy(() => { observer.disconnect(); cancelAnimationFrame(frame); });
    });
  }

  /** Scales the number inside values such as "4.5+" or "7.3K+", keeping its decimals and suffix. */
  show(value: string): string {
    return value.replace(/\d+(\.\d+)?/, number => (Number(number) * this.progress()).toFixed(number.split('.')[1]?.length ?? 0));
  }
}
