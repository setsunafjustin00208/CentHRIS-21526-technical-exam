<template>
  <div>
    <input v-model="search" placeholder="Search" />
    <!-- Fix 5: Added loading state -->
    <div v-if="loading">Loading...</div>
    <div v-else-if="error" class="notification is-danger">{{ error }}</div>
    <div v-else>
      <div v-for="item in items" :key="item.id">{{ item.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
// FIXED CODE - All 5 issues resolved

const search = ref('');
const items = ref([]);
const loading = ref(false);
const error = ref<string | null>(null);

let debounceTimer: NodeJS.Timeout | null = null;
let abortController: AbortController | null = null;

watch(search, async (value) => {
  // Fix 4: Check for empty search to avoid immediate trigger
  if (!value.trim()) {
    items.value = [];
    return;
  }

  // Fix 3: Debouncing
  if (debounceTimer) clearTimeout(debounceTimer);

  debounceTimer = setTimeout(async () => {
    // Fix 3: AbortController for race condition
    if (abortController) abortController.abort();
    abortController = new AbortController();

    try {
      // Fix 5: Set loading state
      loading.value = true;
      error.value = null;

      const res = await fetch(`/api/search?q=${value}`, {
        signal: abortController.signal,
      });

      // Fix 2: Error handling
      if (!res.ok) throw new Error('Search failed');

      // Fix 1: JSON parsing
      items.value = await res.json();
    } catch (err: any) {
      // Fix 2: Error handling
      if (err.name !== 'AbortError') {
        error.value = 'Failed to search';
      }
    } finally {
      loading.value = false;
    }
  }, 400);
});
</script>
