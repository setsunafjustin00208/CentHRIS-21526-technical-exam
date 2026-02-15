export default defineEventHandler((event) => {
  const query = getQuery(event);
  const search = (query.search as string) || '';
  const page = parseInt(query.page as string) || 1;
  const perPage = parseInt(query.per_page as string) || 10;

  // Sample employee data
  const allEmployees = [
    { id: 1, full_name: 'John Doe', email: 'john.doe@centhris.com', department: 'IT' },
    { id: 2, full_name: 'Jane Smith', email: 'jane.smith@centhris.com', department: 'HR' },
    { id: 3, full_name: 'Mike Johnson', email: 'mike.johnson@centhris.com', department: 'Sales' },
    { id: 4, full_name: 'Sarah Williams', email: 'sarah.williams@centhris.com', department: 'IT' },
    { id: 5, full_name: 'David Brown', email: 'david.brown@centhris.com', department: 'Marketing' },
    { id: 6, full_name: 'Emily Davis', email: 'emily.davis@centhris.com', department: 'HR' },
    { id: 7, full_name: 'Robert Miller', email: 'robert.miller@centhris.com', department: 'Sales' },
    { id: 8, full_name: 'Lisa Wilson', email: 'lisa.wilson@centhris.com', department: 'IT' },
    { id: 9, full_name: 'James Moore', email: 'james.moore@centhris.com', department: 'Finance' },
    { id: 10, full_name: 'Maria Garcia', email: 'maria.garcia@centhris.com', department: 'HR' },
    { id: 11, full_name: 'Thomas Anderson', email: 'thomas.anderson@centhris.com', department: 'IT' },
    { id: 12, full_name: 'Jennifer Taylor', email: 'jennifer.taylor@centhris.com', department: 'Sales' },
    { id: 13, full_name: 'Christopher Lee', email: 'christopher.lee@centhris.com', department: 'Marketing' },
    { id: 14, full_name: 'Amanda White', email: 'amanda.white@centhris.com', department: 'HR' },
    { id: 15, full_name: 'Daniel Harris', email: 'daniel.harris@centhris.com', department: 'IT' },
  ];

  // Filter by search
  const filtered = search
    ? allEmployees.filter(emp =>
        emp.full_name.toLowerCase().includes(search.toLowerCase()) ||
        emp.email.toLowerCase().includes(search.toLowerCase()) ||
        emp.department.toLowerCase().includes(search.toLowerCase())
      )
    : allEmployees;

  // Pagination
  const total = filtered.length;
  const lastPage = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const end = start + perPage;
  const data = filtered.slice(start, end);

  return {
    data,
    pagination: {
      current_page: page,
      per_page: perPage,
      total,
      last_page: lastPage,
    },
  };
});
