<template>
  <div class="box">
    <h3 class="title is-5">Assign Schedule</h3>
    <form @submit.prevent="handleSubmit">
      <div class="field">
        <label class="label">Employees</label>
        <div class="control">
          <div class="select is-multiple is-fullwidth">
            <select v-model="selectedEmployees" multiple size="5">
              <option v-for="emp in employees" :key="emp.id" :value="emp.id">
                {{ emp.full_name }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <div class="field">
        <label class="label">Schedule Template</label>
        <div class="control">
          <div class="select is-fullwidth">
            <select v-model="scheduleId" required>
              <option value="">Select a schedule</option>
              <option v-for="schedule in schedules" :key="schedule.id" :value="schedule.id">
                {{ schedule.name }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <div class="field">
        <label class="label">Start Date</label>
        <div class="control">
          <input v-model="startDate" class="input" type="date" required />
        </div>
      </div>

      <div class="field">
        <label class="label">End Date</label>
        <div class="control">
          <input v-model="endDate" class="input" type="date" required />
        </div>
      </div>

      <div class="field is-grouped">
        <div class="control">
          <button class="button is-primary" type="submit" :disabled="loading">
            {{ loading ? 'Assigning...' : 'Assign Schedule' }}
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Employee } from '~/types/employee';
import type { WorkSchedule } from '~/types/workSchedule';

interface Props {
  employees: Employee[];
  schedules: WorkSchedule[];
  loading: boolean;
}

interface Emits {
  (e: 'submit', payload: { employee_ids: number[]; schedule_id: number; start_date: string; end_date: string }): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const selectedEmployees = ref<number[]>([]);
const scheduleId = ref<number | ''>('');
const startDate = ref('');
const endDate = ref('');

const handleSubmit = () => {
  if (selectedEmployees.value.length === 0 || !scheduleId.value) return;

  emit('submit', {
    employee_ids: selectedEmployees.value,
    schedule_id: scheduleId.value as number,
    start_date: startDate.value,
    end_date: endDate.value,
  });
};
</script>
