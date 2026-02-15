<template>
  <div class="section">
    <div class="container">
      <h1 class="title">Assign Work Schedule</h1>

      <div v-if="notification" class="notification" :class="`is-${notification.type}`">
        <button class="delete" @click="notification = null"></button>
        {{ notification.message }}
      </div>

      <AssignmentForm
        :employees="employees"
        :schedules="schedules"
        :loading="loading"
        @submit="handleAssign"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const scheduleStore = useWorkScheduleStore();
const employeeStore = useEmployeeStore();

const employees = computed(() => employeeStore.data);
const schedules = computed(() => scheduleStore.schedules);
const loading = computed(() => scheduleStore.loading);

const notification = ref<{ type: string; message: string } | null>(null);

const handleAssign = async (payload: any) => {
  try {
    await scheduleStore.assignSchedule(payload);
    notification.value = { type: 'success', message: 'Schedule assigned successfully' };
    setTimeout(() => navigateTo('/work-schedules'), 2000);
  } catch (error) {
    notification.value = { type: 'danger', message: 'Failed to assign schedule' };
  }
};

onMounted(async () => {
  await Promise.all([
    employeeStore.getEmployees(),
    scheduleStore.fetchSchedules(),
  ]);
});
</script>
