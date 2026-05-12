import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login/login.component';
import { AuthLayoutComponent } from './layout/auth-layout/auth-layout/auth-layout.component';
import { RegisterComponent } from './features/auth/register/register/register.component';
import { LeaveManagementComponent } from './layout/leave-management/leave-management/leave-management.component';
import { DashboardComponent } from './features/leave-management/dashboard/dashboard.component';
import { ForgotPasswordComponent } from './features/auth/forgot-password/forgot-password/forgot-password.component';
import { LogoutComponent } from './features/auth/logout/logout/logout.component';
import { PendingLeavesComponent } from './features/leave-management/pending-leaves/pending-leaves/pending-leaves.component';
import { MyLeavesComponent } from './features/leave-management/my-leaves/my-leaves/my-leaves.component';
import { permissionGuard } from './core/guard/permission.guard';
import { ApplyLeaveComponent } from './features/leave-management/apply-leave/apply-leave.component';
import { AddLeavesComponent } from './features/leave-management/add-leaves/add-leaves.component';
import { UsersComponent } from './features/leave-management/users/users.component';
import { AddHolidayComponent } from './features/leave-management/add-holiday/add-holiday.component';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        component: LoginComponent,
        pathMatch: 'full',
      },
      {
        path: 'login',
        component: LoginComponent,
      },
      {
        path: 'register',
        component: RegisterComponent,
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordComponent,
      },
      {
        path: 'logout',
        component: LogoutComponent,
      },
    ],
  },
  {
    path: 'leave-management',
    component: LeaveManagementComponent,
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [permissionGuard('dashboard.view')],
      },
      {
        path: 'pending-leaves',
        component: PendingLeavesComponent,
        canActivate: [permissionGuard('pendingLeaves.view')],
      },
      {
        path: 'leave/:id/approve',
        component: PendingLeavesComponent,
        canActivate: [permissionGuard('approved.leave')],
      },
      {
        path: 'leave/:id/reject',
        component: PendingLeavesComponent,
        canActivate: [permissionGuard('rejected.leave')],
      },
      {
        path: 'my-leaves',
        component: MyLeavesComponent,
        canActivate: [permissionGuard('myLeaves.view')],
      },
      {
        path: 'apply-leave',
        component: ApplyLeaveComponent,
        canActivate: [permissionGuard('applyLeave.create')],
      },
      {
        path: 'add-leaves/:empId',
        component: AddLeavesComponent,
        canActivate: [permissionGuard('addLeaves.create')],
      },
      {
        path: 'users',
        component: UsersComponent,
        canActivate: [permissionGuard('users.view')],
      },
      {
        path: 'add-holiday',
        component: AddHolidayComponent,
        canActivate: [permissionGuard('addHoliday.create')],
      },
    ],
  },
];
