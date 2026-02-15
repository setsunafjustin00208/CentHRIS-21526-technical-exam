export interface Employee {
  id: number;
  full_name: string;
  email: string;
  department: string;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}

export interface EmployeeState {
  data: Employee[];
  pagination: Pagination | null;
  loading: boolean;
  error: string | null;
}

export interface EmployeeResponse {
  data: Employee[];
  pagination: Pagination;
}
