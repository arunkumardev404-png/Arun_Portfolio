import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Adds `.in-view` while the element is on screen, so looping motion only runs when visible. */
@Directive({ selector: '[appInView]' })
export class InViewDirective {
  constructor() {
    const element = inject<ElementRef<Element>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const observer = new IntersectionObserver(([entry]) => element.classList.toggle('in-view', entry.isIntersecting), { threshold: .2 });
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
