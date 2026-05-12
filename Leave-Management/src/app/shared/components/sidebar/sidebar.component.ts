import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PermissionService } from '../../../core/services/permission.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent implements OnInit {
  public router = inject(Router);
  public service = inject(PermissionService);
  public userName: string = '';
  public filtered: any[] = [];
  ngOnInit() {
    // console.log(this.filtered, 'filllllllllllllllll');
  }

  public sidebarLinks = [
    {
      name: 'Dashboard',
      link: '/leave-management/dashboard',
      icon: 'bi bi-speedometer2 me-2',
      permission: 'dashboard.view',
    },
    {
      name: 'Pending Leaves',
      link: '/leave-management/pending-leaves',
      icon: 'bi bi-hourglass-split me-2',
      permission: 'pendingLeaves.view',
    },
    {
      name: 'My Leaves',
      link: '/leave-management/my-leaves',
      icon: 'bi bi-calendar2-check me-2',
      permission: 'myLeaves.view',
    },
    {
      name: 'Users',
      link: '/leave-management/users',
      icon: 'bi bi-people me-2',
      permission: 'users.view',
    },
    {
      name: 'Add Holiday',
      link: '/leave-management/add-holiday',
      icon: 'bi bi-calendar-event me-2',
      permission: 'addHoliday.create',
    },
    {
      name: 'Logout',
      link: 'logout',
      icon: 'bi bi-box-arrow-right me-2',
      permission: 'logout.view',
    },
  ];

  public navigateTo(link: any) {
    // console.log(link, 'linkkkkkkkkkkkk');
    this.router.navigate([link.link]);
  }

  public get filt() {
    return this.sidebarLinks.filter((link: any) => {
      // console.log(link.permission, 'perission');
      return this.service.can(link.permission);
    });
  }
}
