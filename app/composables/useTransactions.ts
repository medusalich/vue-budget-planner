import type { Transaction, NewTransaction } from '~/types';
import { mockTransactions } from '~/data/mockTransactions';

const transactions = ref<Transaction[]>([]);
const isLoading = ref(false);
const error = ref<Error | null>(null);
const simulatedRequestMs = 150;
const newestBookedFirst = (a: Transaction, b: Transaction) => b.booked_on.localeCompare(a.booked_on);

function findTransactionOrReportMissing(transactionId: string) {
  const foundTransaction = transactions.value.find((transaction) => transaction.id === transactionId);

  if (!foundTransaction) {
    error.value = new Error(`Transaction ${transactionId} not found`);
  }
  return foundTransaction;
}

/**
 * Every caller shares the same transactions, `isLoading` and `error`.
 * The list stays sorted by `booked_on`, newest first; an unknown id sets `error`.
 * Loads demo data with a short delay, like a real request.
 */
export function useTransactions() {
  const { signedInMemberId } = useSignedInMember();

  async function loadTransactions() {
    error.value = null;
    isLoading.value = true;

    try {
      await new Promise((resolve) => setTimeout(resolve, simulatedRequestMs));

      transactions.value = [...mockTransactions].sort(newestBookedFirst);
    } catch (caughtError) {
      if (caughtError instanceof Error) {
        error.value = caughtError;
      } else {
        error.value = new Error(String(caughtError));
      }
    } finally {
      isLoading.value = false;
    }
  }

  function findTransactionById(transactionId: string) {
    return transactions.value.find((transaction) => transaction.id === transactionId);
  }

  async function removeTransaction(transactionId: string) {
    error.value = null;

    const transactionToRemove = findTransactionOrReportMissing(transactionId);
    if (!transactionToRemove) return;

    transactions.value = transactions.value.filter((transaction) => transaction.id !== transactionId);
  }

  async function addTransaction(newTransaction: NewTransaction) {
    error.value = null;

    const addedTransaction: Transaction = {
      ...newTransaction,
      id: crypto.randomUUID(),
      created_by: signedInMemberId.value,
      created_at: new Date().toISOString(),
    };

    transactions.value = [...transactions.value, addedTransaction].sort(newestBookedFirst);
  }

  async function updateTransaction(transactionId: string, changes: Partial<NewTransaction>) {
    error.value = null;

    const transactionToUpdate = findTransactionOrReportMissing(transactionId);
    if (!transactionToUpdate) return;

    transactions.value = transactions.value
      .map((transaction) => {
        if (transaction.id !== transactionId) return transaction;

        return { ...transaction, ...changes };
      })
      .sort(newestBookedFirst);
  }

  return {
    transactions,
    loadTransactions,
    isLoading,
    removeTransaction,
    error,
    addTransaction,
    updateTransaction,
    findTransactionById,
  };
}
