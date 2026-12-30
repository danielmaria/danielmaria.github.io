import {
  Component,
  OnInit,
  Input,
  ChangeDetectionStrategy,
} from '@angular/core';
import { PdfFrameComponent } from './pdf-frame.component';

@Component({
  selector: 'app-pdf-viewer',
  templateUrl: './pdf-viewer.component.html',
  styleUrls: ['./pdf-viewer.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [PdfFrameComponent],
})
export class PdfViewerComponent implements OnInit {
  @Input() patch: string | undefined;
  constructor() {}

  ngOnInit(): void {}
}
