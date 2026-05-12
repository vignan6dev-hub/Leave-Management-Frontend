import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions } from '@fullcalendar/core/index.js';
import dayGridPlugin from '@fullcalendar/daygrid';
import bootstrap5Plugin from '@fullcalendar/bootstrap5';
import { ApplyLeaveComponent } from '../apply-leave/apply-leave.component';
import { LeaveService } from '../../../core/services/leave/leave.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    FullCalendarModule,
    ApplyLeaveComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  public usrLeaves: any;
  public userName: string = '';
  public currentDate = new Date();
  constructor(private leaveService: LeaveService) {}
  public holidaysList: any[] = [];

  ngOnInit() {
    this.userName = localStorage.getItem('name') || '';
    this.userLeaves();
    this.getHolidays();
  }

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, bootstrap5Plugin],
    themeSystem: 'bootstrap5',
    initialView: 'dayGridMonth',
    weekends: true,
    eventDidMount: (info) => {
      info.el.setAttribute('title', info.event.title);
    },
  };

  getHolidays() {
    this.leaveService.getHolidays().subscribe((res: any) => {
      this.holidaysList = res.holidays;

      this.calendarOptions = {
        ...this.calendarOptions,

        events: this.holidaysList.map((holiday: any) => ({
          title: holiday.name,
          start: holiday.date,
          allDay: true,
          className: 'holiday-event',
        })),
      };
    });
  }

  userLeaves() {
    const empId = localStorage.getItem('empId') || '';
    this.leaveService.userLeaves(empId).subscribe((res: any) => {
      this.usrLeaves = res.userLeaves[0];
    });
  }
}
