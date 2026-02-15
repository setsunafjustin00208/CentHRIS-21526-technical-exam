export default defineEventHandler(() => {
  return {
    data: [
      {
        id: 1,
        name: 'Morning Shift',
        start_time: '08:00',
        end_time: '17:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      },
      {
        id: 2,
        name: 'Night Shift',
        start_time: '20:00',
        end_time: '05:00',
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      },
      {
        id: 3,
        name: 'Weekend Shift',
        start_time: '09:00',
        end_time: '18:00',
        days: ['Saturday', 'Sunday'],
      },
    ],
  };
});
