<template>
  <div class="section">
    <div class="container">
      <h1 class="title">Employees</h1>

      <div v-if="error" class="notification is-danger">
        <button class="delete" @click="error = null"></button>
        {{ error }}
      </div>

      <EmployeeTable
        :employees="employees"
        :loading="loading"
        :pagination="pagination"
        @search="handleSearch"
        @change-page="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const employeeStore = useEmployeeStore();

const employees = computed(() => employeeStore.data);
const loading = computed(() => employeeStore.loading);
const pagination = computed(() => employeeStore.pagination);
const error = computed(() => employeeStore.error);

const handleSearch = async (query: string) => {
  await employeeStore.getEmployees(query, 1);
};

const handlePageChange = async (page: number) => {
  const currentSearch = ''; // You'd track this in state
  await employeeStore.getEmployees(currentSearch, page);
};

onMounted(async () => {
  await employeeStore.getEmployees();
});
</script>
