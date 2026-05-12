import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { LeaveRequest } from '../../models/leave-request';
import { Observable } from 'rxjs';
import { Register } from '../../models/register';

@Injectable({
  providedIn: 'root',
})
export class LeaveService {
  private readonly url = environment.apiUrl;
  constructor(private http: HttpClient) {}

  public register(payload: Register): Observable<Register> {
    return this.http.post<Register>(this.url + '/register', payload);
  }

  public getUsers() {
    return this.http.get(this.url + '/users');
  }

  public applyLeave(payload: LeaveRequest): Observable<LeaveRequest> {
    return this.http.post<LeaveRequest>(this.url + '/apply-leave', payload);
  }

  public getLeavesByManagerId(
    managerId: string,
  ): Observable<{ leaves: LeaveRequest[] }> {
    return this.http.get<{ leaves: LeaveRequest[] }>(
      `${this.url}/manager/leaves/${managerId}`,
    );
  }

  public getLeavesByEmployeeId(
    employeeId: string,
  ): Observable<{ leaves: LeaveRequest[] }> {
    return this.http.get<{ leaves: LeaveRequest[] }>(
      `${this.url}/employee/leaves/${employeeId}`,
    );
  }

  public login(payload: any): Observable<any> {
    return this.http.post<any>(this.url + '/login', payload);
  }

  public forgotPassword(payload: any): Observable<any> {
    return this.http.post<any>(this.url + '/change-password', payload);
  }

  public approveLeave(id: string): Observable<any> {
    return this.http.post<any>(`${this.url}/leave/${id}/approve`, {});
  }

  public rejectLeave(id: string, rejectReason: string): Observable<any> {
    return this.http.post<any>(`${this.url}/leave/${id}/reject`, {
      rejectReason,
    });
  }

  public addLeaves(payload: any) {
    console.log(payload, 'add leaves request');
    return this.http.post<any>(`${this.url}/add-leaves`, payload);
  }

  public userLeaves(empId: any) {
    return this.http.post(this.url + '/user-leaves', { empId: empId });
  }

  public getHolidays() {
    return this.http.get(this.url + '/holidays');
  }

  public addHoliday(payload: any) {
    return this.http.post<any>(`${this.url}/add-holiday`, payload);
  }
}
