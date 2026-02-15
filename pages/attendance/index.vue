<template>
  <div class="section">
    <div class="container">
      <h1 class="title">Attendance Logs (Optimized)</h1>

      <div class="box">
        <p class="mb-3">
          <strong>Total Records:</strong> {{ totalRecords }} |
          <strong>Rendered:</strong> {{ visibleItems.length }}
        </p>

        <div
          ref="scrollContainer"
          class="virtual-scroll-container"
          @scroll="handleScroll"
        >
          <div :style="{ height: `${totalHeight}px`, position: 'relative' }">
            <div
              :style="{
                transform: `translateY(${offsetY}px)`,
                position: 'absolute',
                width: '100%',
              }"
            >
              <table class="table is-fullwidth is-striped">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Date</th>
                    <th>Time In</th>
                    <th>Time Out</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in visibleItems" :key="item.id">
                    <td>{{ item.employee_name }}</td>
                    <td>{{ item.date }}</td>
                    <td>{{ item.time_in }}</td>
                    <td>{{ item.time_out }}</td>
                    <td>
                      <span class="tag" :class="getStatusClass(item.status)">
                        {{ item.status }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface AttendanceLog {
  id: number;
  employee_name: string;
  date: string;
  time_in: string;
  time_out: string;
  status: string;
}

const scrollContainer = ref<HTMLElement | null>(null);
const itemHeight = 45;
const visibleCount = 30;
const overscan = 5;

const allLogs = ref<AttendanceLog[]>([]);
const scrollTop = ref(0);

const totalRecords = computed(() => allLogs.value.length);
const totalHeight = computed(() => allLogs.value.length * itemHeight);

const startIndex = computed(() => {
  const index = Math.floor(scrollTop.value / itemHeight) - overscan;
  return Math.max(0, index);
});

const endIndex = computed(() => {
  const index = startIndex.value + visibleCount + overscan * 2;
  return Math.min(allLogs.value.length, index);
});

const visibleItems = computed(() => {
  return allLogs.value.slice(startIndex.value, endIndex.value);
});

const offsetY = computed(() => startIndex.value * itemHeight);

const handleScroll = (event: Event) => {
  const target = event.target as HTMLElement;
  scrollTop.value = target.scrollTop;
};

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    Present: 'is-success',
    Late: 'is-warning',
    Absent: 'is-danger',
  };
  return classes[status] || '';
};

// Simulate loading 5000 records
onMounted(async () => {
  // In real app, this would be paginated API call
  allLogs.value = Array.from({ length: 5000 }, (_, i) => ({
    id: i + 1,
    employee_name: `Employee ${i + 1}`,
    date: new Date(2026, 0, (i % 30) + 1).toISOString().split('T')[0],
    time_in: '08:00',
    time_out: '17:00',
    status: ['Present', 'Late', 'Absent'][i % 3],
  }));
});
</script>

<style scoped>
.virtual-scroll-container {
  height: 600px;
  overflow-y: auto;
  border: 1px solid #dbdbdb;
  border-radius: 4px;
}

.table {
  margin-bottom: 0;
}
</style>
