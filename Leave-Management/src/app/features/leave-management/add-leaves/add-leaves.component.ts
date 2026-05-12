import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LeaveService } from '../../../core/services/leave/leave.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-leaves',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-leaves.component.html',
  styleUrl: './add-leaves.component.css',
})
export class AddLeavesComponent {
  addLeavesForm!: FormGroup;
  empId: any;
  public activatedRoute = inject(ActivatedRoute);

  public fb = inject(FormBuilder);
  public leaveService = inject(LeaveService);
  public todayDate: string = '';
  public router = inject(Router);

  ngOnInit() {
    this.applyForm();
    this.activatedRoute.params.subscribe((params) => {
      this.empId = params['empId'];
    });
  }

  applyForm() {
    this.addLeavesForm = this.fb.group({
      employeeId: ['', Validators.required],
      casual: ['', Validators.required],
      sick: ['', Validators.required],
      earned: ['', Validators.required],
    });
  }

  submit() {
    const payload = {
      ...this.addLeavesForm.value,
      employeeId: this.empId,
    };

    this.leaveService.addLeaves(payload).subscribe((res: any) => {
      console.log(res);
      if (res) {
        this.addLeavesForm.reset();
        alert('Leaves Added Successfully');
        this.router.navigate(['/leave-management/dashboard']);
      }
    });
  }

  get f() {
    return this.addLeavesForm.controls;
  }
}
