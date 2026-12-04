<template>
  <v-container :max-width="pageMaxWidth">
    <h1 class="text-h4 mb-4">Haushaltsbuch</h1>

    <v-btn
      id="new-transaction-button"
      color="primary"
      prepend-icon="mdi-plus"
      @click="startNewTransaction">
      Buchung erfassen
    </v-btn>

    <TransactionDialog
      v-model="isTransactionDialogOpen"
      :transaction-id="selectedTransactionId"
      :displayed-month="displayedMonth"
      @saved="showMonthOfBookedOn"
      @deleted="focusNewTransactionButton" />

    <MonthSwitcher v-model="displayedMonth">
      <ExpenseSharesControls v-if="lgAndUp" v-model="isExpenseSharesVisible" />
    </MonthSwitcher>

    <MonthTotalsOverview :totals="monthTotals" />

    <ExpenseSharesControls v-if="!lgAndUp" v-model="isExpenseSharesVisible" />

    <v-row>
      <v-col v-if="isExpenseSharesVisible" cols="12" lg="4" order-lg="last">
        <ExpenseShares
          :category-expenses="categoryExpenses"
          :expense-total-cents="monthTotals.expenseCents" />
      </v-col>

      <v-col cols="12" lg="8">
        <TransactionList
          :month="displayedMonth"
          :has-any-transactions="transactions.length > 0"
          :transactions="transactionsInMonth"
          :is-loading="isLoading"
          @select="showTransaction($event)" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
  const { transactions, loadTransactions, isLoading } = useTransactions();
  const { categories, loadCategories } = useCategories();

  onMounted(loadTransactions);
  onMounted(loadCategories);

  const { lgAndUp } = useDisplay();
  const pageMaxWidth = computed(() => (lgAndUp.value ? 1250 : 832));
  const isExpenseSharesVisible = ref(lgAndUp.value);

  const displayedMonth = ref(getIsoMonthOfIsoDate(formatDateAsIsoDate(new Date())));

  const transactionsInMonth = computed(() =>
    transactions.value.filter((transaction) =>
      isBookedInMonth(transaction.booked_on, displayedMonth.value),
    ),
  );

  function showMonthOfBookedOn(bookedOn: string) {
    displayedMonth.value = getIsoMonthOfIsoDate(bookedOn);
  }

  const monthTotals = computed(() => calculateMonthTotals(transactionsInMonth.value, categories.value));

  const categoryExpenses = computed(() =>
    calculateExpensesByCategory(transactionsInMonth.value, categories.value),
  );

  const selectedTransactionId = ref<string | null>(null);
  const isTransactionDialogOpen = ref(false);

  function showTransaction(transactionId: string) {
    selectedTransactionId.value = transactionId;
    isTransactionDialogOpen.value = true;
  }

  function startNewTransaction() {
    selectedTransactionId.value = null;
    isTransactionDialogOpen.value = true;
  }

  function focusNewTransactionButton() {
    document.getElementById('new-transaction-button')?.focus();
  }
</script>
