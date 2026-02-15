<template>
  <div class="section">
    <div class="container">
      <h1 class="title">Work Schedules</h1>

      <div v-if="can('schedule.create')" class="mb-4">
        <NuxtLink to="/work-schedules/assign" class="button is-primary">
          Assign Schedule
        </NuxtLink>
      </div>

      <div class="columns">
        <div class="column is-3">
          <ScheduleFilters />
        </div>
        <div class="column is-9">
          <ScheduleList :schedules="schedules" :loading="loading" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const scheduleStore = useWorkScheduleStore();
const { can, fetchPermissions } = usePermission();

const schedules = computed(() => scheduleStore.schedules);
const loading = computed(() => scheduleStore.loading);

onMounted(async () => {
  await fetchPermissions();
  await scheduleStore.fetchSchedules();
});
</script>
