import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule } from '@ngx-translate/core';

import { PhoneComponent } from './phone.component';

describe('PhoneComponent', () => {
  let component: PhoneComponent;
  let fixture: ComponentFixture<PhoneComponent>;
  const has = (selector: string) => !!fixture.nativeElement.querySelector(selector);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      declarations: [PhoneComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(PhoneComponent);
    component = fixture.componentInstance;
  });

  it('should show a video for mp4', () => {
    component.media = 'demo.mp4';
    fixture.detectChanges();
    expect(has('video')).toBeTrue();
  });

  it('should show an image for gif', () => {
    component.media = 'demo.gif';
    fixture.detectChanges();
    expect(has('img')).toBeTrue();
    expect(has('video')).toBeFalse();
  });

  it('should show the empty screen without media', () => {
    fixture.detectChanges();
    expect(has('.empty')).toBeTrue();
  });
});
