<template>
  <div>
    <!-- Search Input -->
    <div class="field">
      <p class="control has-icons-left">
        <input
          v-model="searchQuery"
          class="input"
          type="text"
          placeholder="Search employees"
        />
        <span class="icon is-left">
          <i class="fas fa-search"></i>
        </span>
      </p>
    </div>

    <!-- Loading Skeleton -->
    <div v-if="loading" class="table-container">
      <table class="table is-fullwidth is-striped is-hoverable">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="i in 10" :key="i">
            <td><div class="skeleton-line"></div></td>
            <td><div class="skeleton-line"></div></td>
            <td><div class="skeleton-line"></div></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Empty State -->
    <div v-else-if="employees.length === 0" class="has-text-centered py-6">
      <span class="icon is-large has-text-grey-light">
        <i class="fas fa-users fa-3x"></i>
      </span>
      <p class="has-text-grey mt-3">No employees found</p>
    </div>

    <!-- Employee Table -->
    <div v-else class="table-container">
      <table class="table is-fullwidth is-striped is-hoverable">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in employees" :key="emp.id">
            <td>{{ emp.full_name }}</td>
            <td>{{ emp.email }}</td>
            <td>{{ emp.department }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <nav
      v-if="pagination && pagination.last_page > 1"
      class="pagination is-centered mt-4"
      role="navigation"
    >
      <a
        class="pagination-previous"
        :disabled="pagination.current_page === 1"
        @click="changePage(pagination.current_page - 1)"
      >
        <span class="icon"><i class="fas fa-chevron-left"></i></span>
      </a>
      <a
        class="pagination-next"
        :disabled="pagination.current_page === pagination.last_page"
        @click="changePage(pagination.current_page + 1)"
      >
        <span class="icon"><i class="fas fa-chevron-right"></i></span>
      </a>
      <ul class="pagination-list">
        <li v-for="page in pagination.last_page" :key="page">
          <a
            class="pagination-link"
            :class="{ 'is-current': page === pagination.current_page }"
            @click="changePage(page)"
          >
            {{ page }}
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
import type { Employee, Pagination } from '~/types/employee';

interface Props {
  employees: Employee[];
  loading: boolean;
  pagination: Pagination | null;
}

interface Emits {
  (e: 'changePage', page: number): void;
  (e: 'search', query: string): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const searchQuery = ref('');
let debounceTimer: NodeJS.Timeout | null = null;

watch(searchQuery, (newValue) => {
  if (debounceTimer) clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    emit('search', newValue);
  }, 400);
});

const changePage = (page: number) => {
  if (page >= 1 && props.pagination && page <= props.pagination.last_page) {
    emit('changePage', page);
  }
};
</script>

<style scoped>
.skeleton-line {
  height: 16px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.pagination-previous:disabled,
.pagination-next:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
