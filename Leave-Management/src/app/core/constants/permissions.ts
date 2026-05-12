export const permissions: Record<string, string[]> = {
  employee: [
    'applyLeave.create',
    'myLeaves.view',
    'dashboard.view',
    'logout.view',
  ],
  manager: [
    'dashboard.view',
    'pendingLeaves.view',
    'applyLeave.create',
    'approved.leave',
    'rejected.leave',
    'logout.view',
    'users.view',
  ],
  hr: [
    'dashboard.view',
    'pendingLeaves.view',
    'applyLeave.create',
    'approved.leave',
    'rejected.leave',
    'logout.view',
    'addLeaves.create',
    'users.view',
    'addHoliday.create',
  ],
};
