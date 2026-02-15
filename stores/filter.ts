import { defineStore } from 'pinia';
import type { FilterState } from '~/types/workSchedule';

export const useFilterStore = defineStore('filter', {
  state: (): FilterState => ({
    search: '',
    dateRange: null,
    department: '',
    page: 1,
  }),

  actions: {
    setSearch(value: string) {
      this.search = value;
      this.page = 1;
    },

    setDateRange(start: string, end: string) {
      this.dateRange = { start, end };
      this.page = 1;
    },

    setDepartment(value: string) {
      this.department = value;
      this.page = 1;
    },

    setPage(value: number) {
      this.page = value;
    },

    resetFilters() {
      this.search = '';
      this.dateRange = null;
      this.department = '';
      this.page = 1;
    },
  },
});
