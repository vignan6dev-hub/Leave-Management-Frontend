import { Component, inject, OnInit } from '@angular/core';
import { LeaveService } from '../../../core/services/leave/leave.service';
import { CommonTableComponent } from '../../../shared/components/common-table/common-table.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonTableComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent implements OnInit {
  public users: any[] = [];
  public cols: any[] = [];
  public data: any[] = [];
  public actions = [
    {
      label: 'Add Leaves',
      routerLink: '/leave-management/add-leaves',
      permission: 'addLeaves.create',
    },
  ];
  public service = inject(LeaveService);
  public router = inject(Router);

  ngOnInit() {
    this.getUsers();
  }

  getUsers() {
    this.service.getUsers().subscribe((res: any) => {
      this.users = res.users;
      this.data = res.users;
      const columns = Object.keys(this.users[0]).filter((key: any) => {
        return key !== '_id' && key !== 'password' && key !== '__v';
      });
      this.cols = columns;
    });
  }

  onActionClick(actions: any) {
    const { link, row } = actions;
    console.log(row, 'rowwwwww');
    console.log(link, 'action clickedddddddddddddddd');
    this.router.navigate([link, row.empId]);
  }
}
