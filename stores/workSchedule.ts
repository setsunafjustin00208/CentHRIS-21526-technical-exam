import { defineStore } from 'pinia';
import type { WorkScheduleState, WorkSchedule, ScheduleAssignment } from '~/types/workSchedule';

export const useWorkScheduleStore = defineStore('workSchedule', {
  state: (): WorkScheduleState => ({
    schedules: [],
    templates: [],
    assignments: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchSchedules() {
      try {
        this.loading = true;
        this.error = null;
        const response = await $fetch<{ data: WorkSchedule[] }>('/api/work-schedules');
        this.schedules = response.data;
      } catch (error) {
        this.error = 'Failed to fetch schedules';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async assignSchedule(payload: { employee_ids: number[]; schedule_id: number; start_date: string; end_date: string }) {
      try {
        this.loading = true;
        this.error = null;
        await $fetch('/api/work-schedules/assign', {
          method: 'POST',
          body: payload,
        });
      } catch (error) {
        this.error = 'Failed to assign schedule';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateAssignment(id: number, payload: Partial<ScheduleAssignment>) {
      try {
        this.loading = true;
        this.error = null;
        await $fetch(`/api/work-schedules/assignments/${id}`, {
          method: 'PUT',
          body: payload,
        });
      } catch (error) {
        this.error = 'Failed to update assignment';
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteAssignment(id: number) {
      try {
        this.loading = true;
        this.error = null;
        await $fetch(`/api/work-schedules/assignments/${id}`, {
          method: 'DELETE',
        });
      } catch (error) {
        this.error = 'Failed to delete assignment';
        throw error;
      } finally {
        this.loading = false;
      }
    },
  },
});
