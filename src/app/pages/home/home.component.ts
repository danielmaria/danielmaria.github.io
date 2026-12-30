import { AfterViewInit, Component } from '@angular/core';
import Aos from 'aos';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    standalone: false
})
export class HomeComponent implements AfterViewInit {
  /** Translation keys of the jobs, newest first. */
  readonly experiences = ['experience_swisscom', 'experience_cocus', 'experience_dbc', 'experience_pucrs'];

  ngAfterViewInit(): void {
    Aos.init({
      duration: 750,
      once: true,
      disable: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }
}
