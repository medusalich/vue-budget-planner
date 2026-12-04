<template>
  <h2>Anteile der Ausgaben</h2>
  <dl class="d-flex flex-column ga-2">
    <div v-for="categoryExpense in categoryExpenses" :key="categoryExpense.category.id">
      <dt>{{ categoryExpense.category.name }}</dt>
      <dd class="d-flex align-center ga-3">
        <v-progress-linear
          class="flex-grow-1"
          :model-value="calculateShareOfTotal(categoryExpense.cents, expenseTotalCents)"
          :max="1"
          :color="categoryExpense.category.color"
          bg-color="on-surface"
          height="8"
          rounded
          aria-hidden="true" />
        <span class="expense-share-value text-no-wrap text-end tabular">
          {{ formatShareOfTotal(categoryExpense.cents, expenseTotalCents) }}
        </span>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
  import type { CategoryExpense } from '~/types';

  defineProps<{ categoryExpenses: CategoryExpense[]; expenseTotalCents: number }>();
</script>

<style scoped>
  .expense-share-value {
    min-width: 3.5em;
  }
</style>
