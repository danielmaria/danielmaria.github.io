import {
  Component,
  Input,
  OnChanges,
  ChangeDetectionStrategy,
} from '@angular/core';
import { environment } from './../../../environments/environment';
import { Project, publishedProjects } from './../../interfaces/project';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ProjectsComponent implements OnChanges {
  @Input() projects: Project[] = [];

  showDrafts = !environment.production;
  visible: Project[] = [];

  ngOnChanges(): void {
    this.visible = publishedProjects(this.projects, this.showDrafts);
  }
}
