import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LeaveService } from '../../../../core/services/leave/leave.service';
import { Router, RouterModule } from '@angular/router';
import {
  email,
  password,
} from '../../../../core/constants/validation-constant';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  public fb = inject(FormBuilder);
  private leaveService = inject(LeaveService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loginfrm();
  }

  loginfrm() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(email)]],
      password: ['', [Validators.required, Validators.pattern(password)]],
    });
  }

  get f() {
    return this.loginForm?.controls;
  }

  submit() {
    this.leaveService.login(this.loginForm?.value).subscribe((res: any) => {
      console.log(res);

      if (res.token) {
        localStorage.clear();
        localStorage.setItem('token', res.token);
        localStorage.setItem('empId', res.empId);
        localStorage.setItem('role', res.role);
        localStorage.setItem('name', res.name);
        this.router.navigate(['/leave-management/dashboard']);
      }
    });
  }

  forgotPassword() {
    this.router.navigate(['forgot-password']);
  }

  Register() {
    this.router.navigate(['register']);
  }
}
