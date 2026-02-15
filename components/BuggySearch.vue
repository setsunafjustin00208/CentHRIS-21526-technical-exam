<template>
  <div>
    <input v-model="search" placeholder="Search" />
    <div v-for="item in items" :key="item.id">{{ item.name }}</div>
  </div>
</template>

<script setup lang="ts">
// BUGGY CODE - Contains 5 issues

const search = ref('');
const items = ref([]);

// Issue 1: Missing JSON parsing
// Issue 2: No error handling
// Issue 3: Race condition - no debouncing or AbortController
// Issue 4: Watch triggers immediately on mount
// Issue 5: No loading state
watch(search, async (value) => {
  const res = await fetch(`/api/search?q=${value}`);
  items.value = res; // Bug 1: Should be await res.json()
});
</script>
