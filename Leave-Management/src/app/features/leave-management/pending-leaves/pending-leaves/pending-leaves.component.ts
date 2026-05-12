import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../../../core/services/leave/leave.service';
import { LeaveRequest } from '../../../../core/models/leave-request';
import { CommonTableComponent } from '../../../../shared/components/common-table/common-table.component';

@Component({
  selector: 'app-pending-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule, CommonTableComponent],
  templateUrl: './pending-leaves.component.html',
  styleUrl: './pending-leaves.component.css',
})
export class PendingLeavesComponent implements OnInit {
  constructor(private leaveService: LeaveService) {}

  public pendingLeaves: LeaveRequest[] = [];
  public rejectReason: string = '';
  public selectedLeaveId: string = '';
  public cols: any[] = [];
  public data: any[] = [];
  public actions: any[] = [
    {
      label: 'Approve',
      routerLink: '/leave-management/pending-leaves/approve',
      permission: 'approved.leave',
    },
    {
      label: 'Reject',
      routerLink: '/leave-management/pending-leaves/reject',
      permission: 'rejected.leave',
    },
  ];

  ngOnInit(): void {
    this.getPendingLeaves();
  }

  setupTableColumns() {
    if (this.pendingLeaves.length > 0) {
      const columns = Object.keys(this.pendingLeaves[0]).filter((key: any) => {
        return (
          key !== '_id' &&
          key !== '__v' &&
          key !== 'managerId' &&
          key !== 'appliedOn' &&
          key !== 'rejectReason' &&
          key !== 'durationType'
        );
      });
      this.cols = columns;
    } else {
      console.log('no pending leaves');
    }
  }

  getPendingLeaves() {
    const id = localStorage.getItem('empId');
    this.leaveService.getLeavesByManagerId(id!).subscribe((res: any) => {
      this.pendingLeaves = res.leaves;
      // console.log(this.pendingLeaves, 'pendingLeaves');
      this.setupTableColumns();
      this.data = res.leaves.map((leave: any) => ({
        ...leave,
        fromDate: new Date(leave.fromDate).toLocaleDateString('en-GB'),
        toDate: new Date(leave.toDate).toLocaleDateString('en-GB'),
        appliedOn: new Date(leave.appliedOn).toLocaleDateString('en-GB'),
      }));
    });
  }

  approve(id: string) {
    console.log(id, 'id');
    this.leaveService.approveLeave(id).subscribe((res: any) => {
      console.log(res, 'res');
      this.getPendingLeaves();
    });
  }

  reject(id: string, rejectReason: string) {
    console.log(id, 'id');
    this.leaveService.rejectLeave(id, rejectReason).subscribe((res: any) => {
      console.log(res, 'res');
      this.getPendingLeaves();
      this.rejectReason = '';
      this.selectedLeaveId = '';
    });
  }

  selectLeaveId(id: string) {
    this.selectedLeaveId = id;
  }

  onActionClicked(event: {
    link: string;
    row: any;
    label: string;
    rejectReason: string;
  }) {
    console.log(event.rejectReason, 'reject reason at pendingggggggggggggggg');
    // this.reject(event.row._id);
    if (event.label === 'Approve') {
      this.approve(event.row._id);
    }

    if (event.label === 'Reject') {
      console.log(event.row._id, 'row id at pendingggggggggggggggg');
      this.reject(event.row._id, event.rejectReason);
    }
  }
}
