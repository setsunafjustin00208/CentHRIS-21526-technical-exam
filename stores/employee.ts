import { defineStore } from 'pinia';
import type { EmployeeState, EmployeeResponse } from '~/types/employee';

export const useEmployeeStore = defineStore('employee', {
  state: (): EmployeeState => ({
    data: [],
    pagination: null,
    loading: false,
    error: null,
  }),

  actions: {
    async getEmployees(search: string = '', page: number = 1) {
      let attempts = 0;
      const maxAttempts = 3;
      const delay = 1000;

      while (attempts < maxAttempts) {
        try {
          this.loading = true;
          this.error = null;

          const response = await $fetch<EmployeeResponse>('/api/employees', {
            query: { search, page, per_page: 10 },
          });

          this.data = response.data;
          this.pagination = response.pagination;
          return;
        } catch (error: any) {
          attempts++;

          const shouldRetry =
            !error.response ||
            (error.response?.status >= 500 && error.response?.status < 600);

          if (shouldRetry && attempts < maxAttempts) {
            await new Promise((resolve) => setTimeout(resolve, delay));
            continue;
          }

          this.error = 'Failed to fetch employees';
          throw error;
        } finally {
          this.loading = false;
        }
      }
    },
  },
});
