<template>
  <v-btn
    variant="outlined"
    prepend-icon="mdi-chart-bar"
    :active="isExpenseSharesVisible"
    :aria-pressed="isExpenseSharesVisible"
    @click="isExpenseSharesVisible = !isExpenseSharesVisible">
    Anteile
  </v-btn>
</template>

<script setup lang="ts">
  const isExpenseSharesVisible = defineModel<boolean>({ required: true });
</script>
