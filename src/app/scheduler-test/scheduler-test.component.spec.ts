import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchedulerTestComponent } from './scheduler-test.component';

describe('SchedulerTestComponent', () => {
  let component: SchedulerTestComponent;
  let fixture: ComponentFixture<SchedulerTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SchedulerTestComponent]
    });
    fixture = TestBed.createComponent(SchedulerTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
