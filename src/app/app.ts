import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactComponent } from './features/contact/contact.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { HeroComponent } from './features/hero/hero.component';
import { UiMorphComponent } from './features/hero/ui-morph.component';
import { ProofStripComponent } from './features/hero/proof-strip.component';
import { RecognitionComponent } from './features/recognition/recognition.component';
import { CreativeGrowthComponent } from './features/services/creative-growth.component';
import { ServicesComponent } from './features/services/services.component';
import { AngularRailComponent } from './features/skills/angular-rail.component';
import { SkillGraphComponent } from './features/skills/skill-graph.component';
import { StoryComponent } from './features/story/story.component';
import { WorkComponent } from './features/work/work.component';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, HeroComponent, ProofStripComponent, UiMorphComponent, ExperienceComponent, RecognitionComponent, AngularRailComponent, SkillGraphComponent, WorkComponent, ServicesComponent, CreativeGrowthComponent, StoryComponent, ContactComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {}
