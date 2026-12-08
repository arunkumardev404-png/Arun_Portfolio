import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILL_NODES } from '../../data/portfolio.data';

@Component({
  selector: 'app-skill-graph',
  template: `
    <section id="skills" class="branch tight shell" aria-labelledby="skills-title">
      <header class="heading"><h2 id="skills-title">One system. Many relationships.</h2><p>Angular interfaces connected to state, services, data, visualisation and production delivery.</p></header>
      <div>
        @for (group of groups; track group.name) {
          <div class="skill-row">
            <h3>{{ group.name }}</h3>
            <ul>
              @for (node of group.nodes; track node.id) {
                <li>
                  <span class="skill-name" [class.sr-only]="node.label === group.name">
                    @if (node.logo) { <img [src]="'assets/tech/' + node.logo" alt="" width="20" height="20"> }
                    {{ node.label }}
                  </span>
                  <p>{{ node.description }}</p>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillGraphComponent {
  // A description shared by several skills is shown once, on the first of them.
  readonly groups = [...new Set(SKILL_NODES.map(node => node.group))].map(name => ({
    name,
    nodes: SKILL_NODES.filter(node => node.group === name).map((node, i, all) =>
      ({ ...node, description: all.findIndex(other => other.description === node.description) === i ? node.description : '' }))
  }));
}
