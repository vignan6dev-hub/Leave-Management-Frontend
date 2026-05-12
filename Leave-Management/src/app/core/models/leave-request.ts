export interface LeaveRequest {
  _id?: string;
  employeeId: number;
  leaveType: 'casual' | 'sick' | 'earned';
  durationType: 'half-day' | 'full-day';
  fromDate: string;
  toDate: string;
  reason?: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedOn: string;
  duration: number;
  department: string;
  rejectReason?: string;
  message?: string;
}
