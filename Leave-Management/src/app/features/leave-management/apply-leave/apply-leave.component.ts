import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LeaveService } from '../../../core/services/leave/leave.service';
import { LeaveRequest } from '../../../core/models/leave-request';
import { Router } from '@angular/router';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './apply-leave.component.html',
  styleUrl: './apply-leave.component.css',
})
export class ApplyLeaveComponent implements OnInit {
  applyLeaveForm!: FormGroup;
  public router = inject(Router);

  public fb = inject(FormBuilder);
  private leaveService = inject(LeaveService);

  private HOLIDAYS: any[] = [];
  public todayDate: string = '';

  ngOnInit() {
    this.applyForm();
    this.getHolidaysList();
    this.todayDate = new Date().toISOString().split('T')[0];
  }

  getHolidaysList() {
    this.leaveService.getHolidays().subscribe((res: any) => {
      console.log(res, 'HOLIDAYS');
      this.HOLIDAYS = res.holidays.map((h: any) => h.date);
    });
  }

  applyForm() {
    this.applyLeaveForm = this.fb.group({
      leaveType: ['', [Validators.required]],
      durationType: ['', [Validators.required]],
      fromDate: ['', [Validators.required]],
      toDate: ['', [Validators.required]],
      reason: ['', [Validators.required]],
    });
  }
  get f() {
    return this.applyLeaveForm.controls;
  }

  submit() {
    if (this.applyLeaveForm.invalid) return;

    if (this.f['fromDate'].value > this.f['toDate'].value) {
      alert('From date cannot be after To date');
      return;
    }

    const empId = localStorage.getItem('empId');

    console.log(empId, 'empppppppppppppppppppppppppppppp');

    const payload: LeaveRequest = {
      ...this.applyLeaveForm.value,
      status: 'pending',
      appliedOn: new Date().toISOString().split('T')[0],
      employeeId: empId,
      duration: this.calculateDays(),
      department: 'IT',
    };

    console.log(payload, 'payloaddddddddddddddddddddd');
    this.leaveService.applyLeave(payload).subscribe(
      (res: any) => {
        console.log(res);
        if (res) {
          this.applyLeaveForm.reset();
          alert('Leaves applied Successfully');
          this.router.navigate(['/leave-management/dashboard']);
        }
      },
      (error) => {
        if (error && error.error && error.error.error) {
          alert(error.error.error);
        } else {
          alert('Something went wrong!');
        }
      },
    );
  }

  calculateDays() {
    let count = 0;
    let current = new Date(this.f['fromDate'].value + 'T00:00:00');
    const end = new Date(this.f['toDate'].value + 'T00:00:00');
    console.log(current, 'current-----------------------', end);
    while (current <= end) {
      const day = current.getDay();
      // const dateStr = current.toISOString().split('T')[0];
      const dateStr =
        current.getFullYear() +
        '-' +
        String(current.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(current.getDate()).padStart(2, '0');
      console.log(
        this.HOLIDAYS,
        'hollllllllllllllllllllll',
        dateStr,
        '---------------',
        day,
        'vvvvvvvvvvvvvvvvvvvvvv',
        !this.HOLIDAYS.includes(dateStr),
      );
      if (day !== 0 && day !== 6 && !this.HOLIDAYS.includes(dateStr)) {
        count++;
      }
      current.setDate(current.getDate() + 1);
    }
    if (this.f['durationType'].value === 'half-day') {
      if (count === 0) {
        return 0;
      }
      count = count - 1 + 0.5;
    }
    return count;
  }
}
