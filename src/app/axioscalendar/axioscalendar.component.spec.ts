import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AxioscalendarComponent } from './axioscalendar.component';

describe('AxioscalendarComponent', () => {
  let component: AxioscalendarComponent;
  let fixture: ComponentFixture<AxioscalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AxioscalendarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AxioscalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
