import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LeaveRequest } from '../../../../core/models/leave-request';
import { LeaveService } from '../../../../core/services/leave/leave.service';
import { CommonTableComponent } from '../../../../shared/components/common-table/common-table.component';

@Component({
  selector: 'app-my-leaves',
  standalone: true,
  imports: [CommonModule, CommonTableComponent],
  templateUrl: './my-leaves.component.html',
  styleUrl: './my-leaves.component.css',
})
export class MyLeavesComponent implements OnInit {
  myLeaves: LeaveRequest[] = [];
  public green = 'green';
  public red = 'red';
  public cols: any[] = [];
  public data: any[] = [];
  constructor(private leaveService: LeaveService) {}
  ngOnInit(): void {
    const id = localStorage.getItem('empId');
    this.leaveService.getLeavesByEmployeeId(id!).subscribe((res: any) => {
      this.myLeaves = res.leaves;

      const columns = Object.keys(this.myLeaves[0]).filter((key: any) => {
        return key !== '_id' && key !== '__v' && key !== 'managerId';
      });
      this.cols = columns;

      this.data = res.leaves.map((leave: any) => ({
        ...leave,
        fromDate: new Date(leave.fromDate).toLocaleDateString('en-GB'),
        toDate: new Date(leave.toDate).toLocaleDateString('en-GB'),
        appliedOn: new Date(leave.appliedOn).toLocaleDateString('en-GB'),
      }));
    });

    // console.log(this.data, '---------------');
    // console.log(this.cols, '---------------');
  }
}
