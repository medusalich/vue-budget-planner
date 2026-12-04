<template>
  <h2>Anteile der Ausgaben</h2>
  <dl>
    <div v-for="categoryExpense in categoryExpenses" :key="categoryExpense.category.id">
      <dt>{{ categoryExpense.category.name }}</dt>
      <dd>
        {{ formatShareOfTotal(categoryExpense.cents, expenseTotalCents) }}
        <v-progress-linear
          :model-value="calculateShareOfTotal(categoryExpense.cents, expenseTotalCents)"
          :max="1"
          :color="categoryExpense.category.color"
          bg-color="on-surface"
          height="8"
          rounded
          aria-hidden="true" />
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
  import type { CategoryExpense } from '~/types';

  defineProps<{ categoryExpenses: CategoryExpense[]; expenseTotalCents: number }>();
</script>
