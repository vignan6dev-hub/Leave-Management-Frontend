import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LeaveService } from '../../../../core/services/leave/leave.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  email,
  password,
} from '../../../../core/constants/validation-constant';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  forgotPasswordForm!: FormGroup;

  public fb = inject(FormBuilder);
  private leaveService = inject(LeaveService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loginfrm();
  }

  loginfrm() {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.pattern(email)]],
      newPassword: ['', [Validators.required, Validators.pattern(password)]],
    });
  }

  get f() {
    return this.forgotPasswordForm?.controls;
  }

  submit() {
    this.leaveService
      .forgotPassword(this.forgotPasswordForm?.value)
      .subscribe((res: any) => {
        console.log(res);
        alert('Password changed successfully');
        this.router.navigate(['/login']);
      });
  }
}
