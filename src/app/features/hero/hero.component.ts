import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowDown, LucideDownload } from '@lucide/angular';
import { MotionService } from '../../core/motion.service';
import { LINKS } from '../../data/portfolio.data';
import { InViewDirective } from '../../shared/in-view.directive';

interface Commit { readonly x: number; readonly y: number; readonly lane: string; readonly title: string; readonly note: string; readonly target: string; readonly delay: number; }

@Component({
  selector: 'app-hero',
  imports: [LucideArrowDown, LucideDownload, InViewDirective],
  template: `
    <section id="home" class="hero shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title"><span class="hero-name">Arun Kumar</span>&ngsp;<span class="word"><span>Angular</span></span>&ngsp;<span class="word"><span>product</span></span>&ngsp;<span class="word"><span>engineer<em>.</em></span></span></h1>
        <p class="hero-years">4.5+ years building enterprise Angular interfaces.</p>
        <p class="hero-line">I connect ideas into <mark>systems</mark>, and systems into <mark>experiences</mark>.</p>
        <p class="hero-caps">Angular · Agentic AI · SaaS · Creative AI · Digital Growth</p>
        <div class="hero-actions">
          <a class="button button-solid" [href]="links.resume" download>Download résumé <svg lucideDownload aria-hidden="true"></svg></a>
          <button class="button" type="button" (click)="go('experience')">View experience <svg lucideArrowDown aria-hidden="true"></svg></button>
        </div>
        <p class="hero-more">
          <button class="link" type="button" (click)="go('work')">Explore my work</button>
          <button class="link" type="button" (click)="go('services')">Start a project</button>
          <button class="link" type="button" (click)="go('contact')">Contact me</button>
        </p>
        <ul class="availability" aria-label="Availability">
          <li>Open to Angular opportunities</li><li>Selected freelance projects</li><li>Tamil Nadu, India</li>
        </ul>
      </div>

      <nav class="graph" aria-label="Career graph">
        <svg appInView viewBox="50 20 610 660">
          <g aria-hidden="true">
            <path class="lane career" pathLength="1" d="M90 650V50"/>
            <path class="lane independent" pathLength="1" d="M90 305C90 240 285 275 285 205V50"/>
            <path class="lane creative" pathLength="1" d="M90 485C90 425 480 460 480 380V50"/>
          </g>
          <g aria-hidden="true"><circle class="packet p1" r="7"/><circle class="packet p2" r="7"/><circle class="packet p3" r="7"/></g>
          @for (c of commits; track c.title) {
            <a [attr.class]="'commit ' + c.lane" [attr.href]="'#' + c.target" (click)="follow($event, c.target)" [style.--d]="c.delay + 's'">
              <rect class="hit" [attr.x]="c.x - 22" [attr.y]="c.y - 30" width="150" height="66"/>
              <circle [attr.cx]="c.x" [attr.cy]="c.y" r="13"/>
              <text class="title" [attr.x]="c.x + 28" [attr.y]="c.y + 2">{{ c.title }}</text>
              <text class="note" [attr.x]="c.x + 28" [attr.y]="c.y + 27">{{ c.note }}</text>
            </a>
          }
        </svg>
      </nav>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {
  readonly links = LINKS;
  private readonly motion = inject(MotionService);
  readonly commits: readonly Commit[] = [
    { x: 90, y: 640, lane: 'career', title: '2018', note: 'B.E. Computer Science', target: 'story', delay: .15 },
    { x: 90, y: 520, lane: 'career', title: '2022', note: 'Mobius', target: 'experience', delay: .35 },
    { x: 90, y: 360, lane: 'career', title: '2024', note: 'Xtract.io', target: 'experience', delay: .65 },
    { x: 90, y: 90, lane: 'career', title: 'Today', note: 'Angular 21', target: 'skills', delay: 1.35 },
    { x: 285, y: 150, lane: 'independent', title: 'Sarvexture', note: 'Independent', target: 'work', delay: 1.25 },
    { x: 480, y: 265, lane: 'creative', title: 'Creative AI', note: 'Video · Social', target: 'creative', delay: 1.1 }
  ];

  go(id: string): void { this.motion.scrollTo(id); }
  follow(event: Event, id: string): void { event.preventDefault(); this.go(id); }
}
