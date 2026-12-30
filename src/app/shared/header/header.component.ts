import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { environment } from './../../../environments/environment';
import { publishedProjects } from './../../interfaces/project';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class HeaderComponent {
  readonly socials = [
    {
      icon: 'linkedin' as const,
      label: 'LinkedIn',
      url: 'http://www.linkedin.com/in/danielmariadasilva/',
    },
    {
      icon: 'github' as const,
      label: 'GitHub',
      url: 'https://github.com/danielmaria/',
    },
    {
      icon: 'instagram' as const,
      label: 'Instagram',
      url: 'https://www.instagram.com/dan_maria/',
    },
  ];

  readonly languages = [
    { code: 'uk', label: 'EN', name: 'English', html: 'en' },
    { code: 'br', label: 'PT', name: 'Português', html: 'pt-BR' },
  ];

  readonly degrees = ['posDegree', 'firstDegree', 'secondDegree'];

  readonly orbit = [
    'Java',
    'Claude AI',
    'Spring Boot',
    'GitLab CI',
    'Micronaut',
    'React',
    'Kafka',
    'Angular',
  ].map((name, i, all) => ({ name, angle: (i * 360) / all.length }));

  constructor(public translate: TranslateService) {}

  hasProjects(projects: unknown): boolean {
    return publishedProjects(projects, !environment.production).length > 0;
  }

  isCurrent(code: string): boolean {
    return (this.translate.currentLang || this.translate.defaultLang) === code;
  }

  switchLanguage(code: string) {
    this.translate.use(code);
    document.documentElement.lang =
      this.languages.find((l) => l.code === code)?.html ?? 'en';
  }
}
