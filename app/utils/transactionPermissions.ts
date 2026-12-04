import type { Transaction } from '~/types';

/** Only the member who entered a booking may edit it, regardless of whose account paid. */
export function mayBeEditedBy(transaction: Transaction, memberId: string): boolean {
  return transaction.created_by === memberId;
}
