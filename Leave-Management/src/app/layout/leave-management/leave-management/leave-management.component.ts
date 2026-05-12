import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-leave-management',
  standalone: true,
  imports: [RouterModule, CommonModule, SidebarComponent],
  templateUrl: './leave-management.component.html',
  styleUrl: './leave-management.component.css',
})
export class LeaveManagementComponent {}
