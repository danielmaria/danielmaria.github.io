import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  ViewChild,
  ChangeDetectionStrategy,
} from '@angular/core';

/** A phone frame that plays a project's screen recording while it is on screen. */
@Component({
  selector: 'app-phone',
  templateUrl: './phone.component.html',
  styleUrls: ['./phone.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class PhoneComponent implements AfterViewInit, OnDestroy {
  @Input() media?: string;
  @Input() poster?: string;
  @Input() speed = 1;
  @Input() name = '';

  @ViewChild('video') video?: ElementRef<HTMLVideoElement>;

  playing = false;
  /** Set once the visitor pauses, so that scrolling does not start the video again. */
  private stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private observer?: IntersectionObserver;

  get isVideo(): boolean {
    return /\.(mp4|webm)$/i.test(this.media ?? '');
  }

  ngAfterViewInit(): void {
    const video = this.video?.nativeElement;
    if (!video) {
      return;
    }
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
        } else if (!this.stopped) {
          this.play(video);
        }
      },
      { threshold: 0.4 },
    );
    this.observer.observe(video);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggle(video: HTMLVideoElement): void {
    this.stopped = !video.paused;
    if (this.stopped) {
      video.pause();
    } else {
      this.play(video);
    }
  }

  private play(video: HTMLVideoElement): void {
    // A browser may refuse to autoplay (battery saver, for one); the button still works.
    video.playbackRate = this.speed;
    video.play().catch(() => undefined);
  }
}
