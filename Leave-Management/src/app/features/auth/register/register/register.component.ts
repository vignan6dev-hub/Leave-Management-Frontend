import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Register } from '../../../../core/models/register';
import { LeaveService } from '../../../../core/services/leave/leave.service';
import { Router } from '@angular/router';
import {
  email,
  mobile,
  name,
  password,
} from '../../../../core/constants/validation-constant';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;

  public fb = inject(FormBuilder);
  private leaveService = inject(LeaveService);
  private route = inject(Router);

  ngOnInit(): void {
    this.registerfrm();
  }

  registerfrm() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(name)]],
      email: ['', [Validators.required, Validators.pattern(email)]],
      password: ['', [Validators.required, Validators.pattern(password)]],
      role: ['', [Validators.required]],
      mobileno: ['', [Validators.required, Validators.pattern(mobile)]],
      department: ['', [Validators.required]],
      designation: ['', [Validators.required]],
    });
  }

  get f() {
    return this.registerForm?.controls;
  }

  submit() {
    console.log(this.registerForm?.value, 'register form value');
    // if (this.registerForm.invalid) {
    //   return;
    // }

    this.leaveService
      .register(this.registerForm?.value)
      .subscribe((res: Register) => {
        console.log(res);
        this.route.navigate(['/login']);
      });
  }
}
