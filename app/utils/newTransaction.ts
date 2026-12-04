import type { NewTransaction } from '~/types';

export interface EnteredTransactionFields {
  amountCents: number;
  bookedOn: string;
  categoryId: string;
  accountId: string;
  note: string;
}

/** Maps the entered fields to column names. An empty note becomes `null`, so "no note" is stored one way only. */
export function buildNewTransaction(enteredFields: EnteredTransactionFields): NewTransaction {
  return {
    amount_cents: enteredFields.amountCents,
    booked_on: enteredFields.bookedOn,
    category_id: enteredFields.categoryId,
    account_id: enteredFields.accountId,
    note: enteredFields.note === '' ? null : enteredFields.note,
  };
}
