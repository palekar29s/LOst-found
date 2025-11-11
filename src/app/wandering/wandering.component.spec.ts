import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WanderingComponent } from './wandering.component';

describe('WanderingComponent', () => {
  let component: WanderingComponent;
  let fixture: ComponentFixture<WanderingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WanderingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WanderingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
