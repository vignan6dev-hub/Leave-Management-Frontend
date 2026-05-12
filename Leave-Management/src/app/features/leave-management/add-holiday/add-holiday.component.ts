import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LeaveService } from '../../../core/services/leave/leave.service';

@Component({
  selector: 'app-add-holiday',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-holiday.component.html',
  styleUrl: './add-holiday.component.css',
})
export class AddHolidayComponent {
  public holidayForm!: FormGroup;
  public fb = inject(FormBuilder);
  public leaveService = inject(LeaveService);
  todayDate: string = '';

  ngOnInit() {
    this.holidayfrm();
    this.todayDate = new Date().toISOString().split('T')[0];
  }

  get f() {
    return this.holidayForm.controls;
  }

  holidayfrm() {
    this.holidayForm = this.fb.group({
      name: ['', Validators.required],
      date: ['', Validators.required, Validators.maxLength(10)],
      title: ['', Validators.required],
      year: ['', Validators.required],
    });
  }

  submit() {
    this.leaveService
      .addHoliday(this.holidayForm.value)
      .subscribe((res: any) => {
        console.log(res);
      });
  }
}
