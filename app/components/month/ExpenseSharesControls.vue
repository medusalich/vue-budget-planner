<template>
  <div class="d-flex align-center ga-2">
    <v-btn
      variant="outlined"
      prepend-icon="mdi-chart-bar"
      :active="isExpenseSharesVisible"
      :aria-pressed="isExpenseSharesVisible"
      @click="isExpenseSharesVisible = !isExpenseSharesVisible">
      Anteile
    </v-btn>
    <span aria-hidden="true">in</span>
    <v-btn-toggle
      v-model="shownUnits"
      multiple
      mandatory
      divided
      variant="outlined"
      density="compact"
      role="group"
      aria-label="Anteile in"
      :disabled="!isExpenseSharesVisible">
      <v-btn value="percent" :aria-pressed="shownUnits.includes('percent')">%</v-btn>
      <v-btn value="euro" :aria-pressed="shownUnits.includes('euro')">€</v-btn>
    </v-btn-toggle>
  </div>
</template>

<script setup lang="ts">
  import type { ExpenseShareUnit } from '~/types';

  const isExpenseSharesVisible = defineModel<boolean>({ required: true });
  const shownUnits = defineModel<ExpenseShareUnit[]>('shownUnits', { required: true });
</script>
