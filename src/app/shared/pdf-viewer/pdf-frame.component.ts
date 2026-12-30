import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { PdfViewerModule } from 'ng2-pdf-viewer';

// Separate from app-pdf-viewer so that @defer there loads pdf.js only when a certificate is opened.
@Component({
  selector: 'app-pdf-frame',
  templateUrl: './pdf-frame.component.html',
  host: { style: 'display: contents' },
  imports: [PdfViewerModule],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class PdfFrameComponent {
  @Input() patch: string | undefined;
}
