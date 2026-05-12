import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { PermissionService } from '../../../core/services/permission.service';
import { permissions } from '../../../core/constants/permissions';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-common-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './common-table.component.html',
  styleUrl: './common-table.component.css',
})
export class CommonTableComponent {
  @Input() columns: string[] = [];
  @Input() data: any[] = [];
  @Input() actions?: any[] = [];
  @Output() actionClicked = new EventEmitter<any>();

  public showAction: boolean = false;

  public service = inject(PermissionService);

  rejectReason: string = '';
  roww: any;
  actionLink: string = '';
  label: string = '';

  ngOnInit(): void {
    this.show();
    console.log(this.data, 'dddddddd---------------');
    console.log(this.columns, '-----ccccccccc----------', this.actions);
  }

  navigate(link: string, label: string, row: any, rejectReason?: string) {
    console.log(row._id, 'rowidddddddddddddddddd');
    this.actionClicked.emit({ link, row, label, rejectReason });
    this.rejectReason = '';
  }

  setRej(link: string, label: string, row: any) {
    this.roww = row;
    this.actionLink = link;
    this.label = label;
  }

  show() {
    this.showAction =
      this.actions?.some((d) => this.hasPermission(d.permission)) ?? false;
    console.log(this.showAction, 'show action');
  }

  hasPermission(permission: string): boolean {
    let userRole = localStorage.getItem('role');

    const perm = permissions[userRole || ''];

    return perm?.includes(permission);
  }
}
