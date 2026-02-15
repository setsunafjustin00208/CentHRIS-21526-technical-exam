export default defineEventHandler(() => {
  return {
    permissions: [
      'employee.view',
      'employee.create',
      'employee.update',
      'employee.delete',
      'schedule.view',
      'schedule.create',
      'schedule.update',
      'schedule.delete',
    ],
  };
});
