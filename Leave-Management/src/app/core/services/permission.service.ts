import { Injectable } from '@angular/core';
import { permissions } from '../constants/permissions';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class PermissionService {
  constructor() {}

  private role: string = localStorage.getItem('role') || '';

  public can(permission: string): boolean {
    const role = localStorage.getItem('role') || '';
    return permissions[role]?.includes(permission) ?? false;
  }
}
