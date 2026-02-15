<template>
  <div class="box">
    <h3 class="title is-5">Filters</h3>
    <div class="field">
      <label class="label">Search</label>
      <div class="control">
        <input v-model="search" class="input" type="text" placeholder="Search schedules" />
      </div>
    </div>

    <div class="field">
      <label class="label">Department</label>
      <div class="control">
        <div class="select is-fullwidth">
          <select v-model="department">
            <option value="">All Departments</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
          </select>
        </div>
      </div>
    </div>

    <div class="field is-grouped">
      <div class="control">
        <button class="button is-primary" @click="applyFilters">Apply</button>
      </div>
      <div class="control">
        <button class="button is-light" @click="resetFilters">Reset</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const filterStore = useFilterStore();

const search = ref(filterStore.search);
const department = ref(filterStore.department);

const applyFilters = () => {
  filterStore.setSearch(search.value);
  filterStore.setDepartment(department.value);
};

const resetFilters = () => {
  filterStore.resetFilters();
  search.value = '';
  department.value = '';
};
</script>
