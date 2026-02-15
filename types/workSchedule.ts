export interface WorkSchedule {
  id: number;
  name: string;
  start_time: string;
  end_time: string;
  days: string[];
}

export interface ScheduleTemplate {
  id: number;
  name: string;
  description: string;
}

export interface ScheduleAssignment {
  id: number;
  employee_id: number;
  schedule_id: number;
  start_date: string;
  end_date: string;
}

export interface WorkScheduleState {
  schedules: WorkSchedule[];
  templates: ScheduleTemplate[];
  assignments: ScheduleAssignment[];
  loading: boolean;
  error: string | null;
}

export interface FilterState {
  search: string;
  dateRange: { start: string; end: string } | null;
  department: string;
  page: number;
}
