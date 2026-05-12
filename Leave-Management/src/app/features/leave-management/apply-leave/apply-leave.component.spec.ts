import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyLeaveComponent } from './apply-leave.component';
import { provideHttpClient } from '@angular/common/http';

describe('ApplyLeaveComponent', () => {
  let component: ApplyLeaveComponent;
  let fixture: ComponentFixture<ApplyLeaveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyLeaveComponent],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplyLeaveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return 5 for 5 working days', () => {
    component.applyLeaveForm.patchValue({
      fromDate: '2026-05-11',
      toDate: '2026-05-15',
      durationType: 'full-day',
    });
    expect(component.calculateDays()).toBe(5);
  });

  it('should exclude weekends', () => {
    component.applyLeaveForm.patchValue({
      fromDate: '2026-05-11',
      toDate: '2026-05-17', // includes Saturday and Sunday
      durationType: 'full-day',
    });
    expect(component.calculateDays()).toBe(5); // only 5 working days
  });
});
