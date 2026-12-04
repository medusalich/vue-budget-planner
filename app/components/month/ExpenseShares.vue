<template>
  <h2>Anteile der Ausgaben</h2>
  <dl class="expense-shares ga-2">
    <div
      v-for="categoryExpense in categoryExpenses"
      :key="categoryExpense.category.id"
      class="expense-share">
      <dt>{{ categoryExpense.category.name }}</dt>
      <dd>
        <v-progress-linear
          :model-value="calculateShareOfTotal(categoryExpense.cents, expenseTotalCents)"
          :max="1"
          :color="categoryExpense.category.color"
          bg-color="on-surface"
          height="8"
          rounded
          aria-hidden="true" />
        <span class="text-no-wrap text-end tabular" aria-hidden="true">
          {{ formatShareInUnits(categoryExpense.cents, expenseTotalCents, shownUnits) }}
        </span>
        <span class="d-sr-only">
          {{ formatCentsAsEuro(categoryExpense.cents) }},
          {{ formatShareOfTotal(categoryExpense.cents, expenseTotalCents) }}
        </span>
      </dd>
    </div>
  </dl>
</template>

<script setup lang="ts">
  import type { CategoryExpense, ExpenseShareUnit } from '~/types';

  defineProps<{
    categoryExpenses: CategoryExpense[];
    expenseTotalCents: number;
    shownUnits: ExpenseShareUnit[];
  }>();
</script>

<style scoped>
  .expense-shares {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .expense-share {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: subgrid;
  }

  .expense-share dt {
    grid-column: 1 / -1;
  }

  .expense-share dd {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: subgrid;
    align-items: center;
  }
</style>
