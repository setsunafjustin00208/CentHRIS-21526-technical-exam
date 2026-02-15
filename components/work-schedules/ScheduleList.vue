<template>
  <div>
    <div v-if="loading" class="has-text-centered py-6">Loading schedules...</div>
    <div v-else-if="schedules.length === 0" class="has-text-centered py-6">
      <p class="has-text-grey">No schedules found</p>
    </div>
    <div v-else class="table-container">
      <table class="table is-fullwidth is-striped is-hoverable">
        <thead>
          <tr>
            <th>Name</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Days</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="schedule in schedules" :key="schedule.id">
            <td>{{ schedule.name }}</td>
            <td>{{ schedule.start_time }}</td>
            <td>{{ schedule.end_time }}</td>
            <td>{{ schedule.days.join(', ') }}</td>
            <td>
              <NuxtLink :to="`/work-schedules/${schedule.id}`" class="button is-small is-info">
                View
              </NuxtLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { WorkSchedule } from '~/types/workSchedule';

interface Props {
  schedules: WorkSchedule[];
  loading: boolean;
}

defineProps<Props>();
</script>
