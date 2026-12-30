import { Course } from './../../interfaces/course';
import {
  Component,
  Input,
  OnChanges,
  ChangeDetectionStrategy,
} from '@angular/core';
import { NgbModal, ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class CoursesComponent implements OnChanges {
  private static readonly PREVIEW = 4;

  @Input() courses: Course[] = [];
  @Input() certificationTitle: String | null = null;

  query = '';
  showAll = false;
  matches: Course[] = [];
  visible: Course[] = [];
  totals = { count: 0, hours: 0, from: 0, to: 0 };
  closeResult = '';

  constructor(private modalService: NgbModal) {}

  ngOnChanges(): void {
    if (!Array.isArray(this.courses)) {
      this.courses = [];
    }
    this.courses.sort(
      (c1, c2) => new Date(c2.date).getTime() - new Date(c1.date).getTime(),
    );
    const years = this.courses.map((course) =>
      new Date(course.date).getFullYear(),
    );
    this.totals = {
      count: this.courses.length,
      hours: Math.round(
        this.courses.reduce((sum, course) => sum + course.duration, 0) / 60,
      ),
      from: years[years.length - 1],
      to: years[0],
    };
    this.update();
  }

  search(query: string): void {
    this.query = query.trim().toLowerCase();
    this.update();
  }

  toggleAll(): void {
    this.showAll = !this.showAll;
    this.update();
  }

  private update(): void {
    this.matches = this.courses.filter((course) =>
      `${course.title} ${course.company}`.toLowerCase().includes(this.query),
    );
    this.visible =
      this.showAll || this.query
        ? this.matches
        : this.matches.slice(0, CoursesComponent.PREVIEW);
  }

  open(content: any) {
    this.modalService
      .open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' })
      .result.then(
        (result) => {
          this.closeResult = `Closed with: ${result}`;
        },
        (reason) => {
          this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
        },
      );
  }

  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return `with: ${reason}`;
    }
  }
}
