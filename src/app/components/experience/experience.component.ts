import {
  Component,
  Input,
  OnChanges,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Experience } from './../../interfaces/experience';

interface ProjectView {
  title?: string;
  technologies?: string[];
  shortDescription?: string;
  lead: string;
  rest: string[];
  open: boolean;
}

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ExperienceComponent implements OnChanges {
  @Input() experience: Experience | null = null;

  projects: ProjectView[] = [];

  ngOnChanges(): void {
    this.projects = (this.experience?.projects ?? []).map((project) => {
      // The first paragraph is always visible; the others open with "Read more".
      const [lead, ...rest] = (project.description ?? '').split(/<br\s*\/?>/);
      return {
        title: project.title?.replace(/:$/, ''),
        technologies: project.technologies,
        shortDescription: project.shortDescription,
        lead,
        rest: rest.filter((paragraph) => paragraph.trim()),
        open: false,
      };
    });
  }
}
