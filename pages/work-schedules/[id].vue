<template>
  <div class="section">
    <div class="container">
      <h1 class="title">Schedule Details</h1>

      <div v-if="loading" class="has-text-centered py-6">Loading...</div>
      <div v-else-if="schedule" class="box">
        <h2 class="subtitle">{{ schedule.name }}</h2>
        <div class="content">
          <p><strong>Start Time:</strong> {{ schedule.start_time }}</p>
          <p><strong>End Time:</strong> {{ schedule.end_time }}</p>
          <p><strong>Days:</strong> {{ schedule.days.join(', ') }}</p>
        </div>

        <div v-if="can('schedule.update')" class="buttons">
          <button class="button is-primary">Edit</button>
          <button class="button is-danger" @click="handleDelete">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const scheduleStore = useWorkScheduleStore();
const { can, fetchPermissions } = usePermission();

const schedule = computed(() => 
  scheduleStore.schedules.find(s => s.id === Number(route.params.id))
);
const loading = computed(() => scheduleStore.loading);

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this schedule?')) {
    // Delete logic here
    navigateTo('/work-schedules');
  }
};

onMounted(async () => {
  await fetchPermissions();
  if (scheduleStore.schedules.length === 0) {
    await scheduleStore.fetchSchedules();
  }
});
</script>
