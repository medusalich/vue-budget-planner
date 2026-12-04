# Decision records

Why this project is built the way it is. One file per decision, numbered in the order the
decisions were taken, so reading from `0001` downwards is reading the project's history.

`accepted` means decided and in the code. `proposed` means decided but not built yet.

A record is never rewritten. When a decision changes, a new one is written and the old one gets
`superseded by` with its number, so what was thought at the time stays readable. The empty form
is in [0000-template.md](0000-template.md).

## By subject

### The domain: what gets recorded

- [0001](0001-money-is-stored-as-integer-cents.md) — Money is stored as integer cents
- [0002](0002-the-sign-lives-in-the-category.md) — The sign lives in the category, not in the amount
- [0003](0003-an-unknown-pot-instead-of-a-nullable-column.md) — An unknown pot instead of a nullable column
- [0004](0004-created-by-is-a-security-field-not-who-paid.md) — `created_by` is a security field, not who paid
- [0016](0016-money-moving-inside-the-household-is-not-recorded.md) — Money moving inside the household is not recorded

### Categories and accounts

- [0011](0011-category-ids-are-chosen-never-derived-from-the-name.md) — Category ids are chosen, never derived from the name
- [0012](0012-category-colours-are-validated-not-picked-by-eye.md) — Category colours are validated, not picked by eye
- [0013](0013-an-account-is-a-pot-of-money.md) — An account is a pot of money
- [0014](0014-account-ids-are-stable-slugs-not-uuids.md) — Account ids are stable slugs, not uuids

### What enters and leaves the repository

- [0006](0006-pnpm-runs-no-lifecycle-scripts-by-default.md) — pnpm runs no lifecycle scripts by default
- [0007](0007-releases-wait-before-they-are-installed.md) — Releases wait before they are installed
- [0015](0015-real-household-data-never-enters-the-repository.md) — Real household data never enters the repository

### Running without a database

- [0005](0005-demo-data-mirrors-the-schema.md) — Demo data mirrors the schema
- [0008](0008-demo-mode-shares-the-pages-of-live-mode.md) — Demo mode shares the pages of live mode
- [0017](0017-live-changes-propagate-without-a-reload.md) — Live changes propagate without a reload
- [0018](0018-the-demo-loader-waits.md) — The demo loader waits
- [0059](0059-demo-data-moves-with-the-calendar.md) — Demo data moves with the calendar

### The data layer

- [0010](0010-entered-data-is-never-lost-to-an-error.md) — Entered data is never lost to an error
- [0021](0021-failures-are-state-not-exceptions.md) — Failures are state, not exceptions
- [0023](0023-the-write-interface-takes-only-what-a-form-can-supply.md) — The write interface takes only what a form can supply
- [0027](0027-categories-and-accounts-are-reached-through-composables.md) — Categories and accounts are reached through composables
- [0028](0028-shared-state-lives-in-module-scope-not-in-a-store.md) — Shared state lives in module scope, not in a store
- [0029](0029-named-accessors-instead-of-a-general-filter.md) — Named accessors instead of a general filter
- [0033](0033-who-is-signed-in-is-its-own-composable.md) — Who is signed in is its own composable

### Code organisation and tests

- [0009](0009-tests-live-in-a-top-level-folder.md) — Tests live in a top-level folder
- [0019](0019-the-whole-test-suite-runs-in-one-environment.md) — The whole test suite runs in one environment
- [0020](0020-framework-dependent-tests-live-in-their-own-folder.md) — Framework-dependent tests live in their own folder
- [0022](0022-imports-use-the-alias-where-a-typescript-project-resolves-it.md) — Imports use the alias where a TypeScript project resolves it
- [0024](0024-logic-leaves-the-component.md) — Logic leaves the component
- [0034](0034-calculation-is-separated-from-input-and-output.md) — Calculation is separated from input and output
- [0052](0052-the-page-loads-what-several-components-show.md) — The page loads what several components show
- [0053](0053-a-month-is-a-yyyy-mm-string.md) — A month is a `YYYY-MM` string

### The interface

- [0025](0025-routing-is-introduced-before-it-is-needed.md) — Routing is introduced before it is needed
- [0026](0026-the-transaction-form-lives-in-a-dialog.md) — The transaction form lives in a dialog
- [0030](0030-four-device-sizes-not-mobile-first.md) — Four device sizes, not mobile-first
- [0031](0031-accessibility-targets-wcag-2-2-level-aa.md) — Accessibility targets WCAG 2.2 Level AA
- [0032](0032-appearance-comes-from-props.md) — Appearance comes from props
- [0050](0050-label-contrast-is-raised-through-the-theme.md) — Label contrast is raised through the theme
- [0055](0055-the-month-row-stays-on-one-line.md) — The month row stays on one line
- [0057](0057-focus-moves-to-the-label-when-its-control-goes.md) — Focus moves to the label when its control goes
- [0058](0058-the-framework-speaks-german.md) — The framework speaks German
- [0062](0062-the-page-is-as-wide-as-its-content.md) — The page is as wide as its content

### The transaction list

- [0035](0035-a-row-shows-four-things.md) — A row shows four things
- [0036](0036-the-whole-row-is-the-control.md) — The whole row is the control
- [0037](0037-deleting-lives-only-in-the-dialog.md) — Deleting lives only in the dialog
- [0038](0038-the-list-has-one-appearance.md) — The list has one appearance
- [0039](0039-view-filters-wait.md) — View filters wait, superseded by 0051
- [0040](0040-the-special-states-come-from-the-framework.md) — The special states come from the framework
- [0049](0049-the-loading-state-is-announced-as-text.md) — The loading state is announced as text
- [0051](0051-the-list-shows-one-month-at-a-time.md) — The list shows one month at a time
- [0054](0054-the-month-totals-stand-above-the-list.md) — The month totals stand above the list

### The expense shares

- [0060](0060-every-expense-category-gets-a-bar-measured-against-the-whole.md) — Every expense category gets a bar measured against the whole
- [0061](0061-the-shares-can-be-hidden-and-shown-in-percent-euros-or-both.md) — The shares can be hidden and shown in percent, euros or both

### The transaction dialog

- [0041](0041-someone-elses-transaction-shows-no-edit-button.md) — Someone else's transaction shows no edit button
- [0042](0042-saving-an-edit-returns-to-the-transaction.md) — Saving an edit returns to the transaction
- [0043](0043-the-discard-question-compares-entered-text.md) — The discard question compares entered text
- [0044](0044-escape-and-a-click-outside-go-back-one-step.md) — Escape and a click outside go back one step
- [0045](0045-deleting-starts-from-the-edit-state.md) — Deleting starts from the edit state
- [0046](0046-an-icon-only-button-is-a-native-button.md) — An icon-only button is a native button
- [0047](0047-after-a-delete-the-focus-moves-to-the-new-entry-button.md) — After a delete the focus moves to the new-entry button
- [0048](0048-enter-in-a-field-saves-the-form.md) — Enter in a field saves the form
- [0056](0056-the-view-follows-a-saved-transaction-into-its-month.md) — The view follows a saved transaction into its month

## In order

| #    | Date       | Status             | Decision                                                                                                                             |
| ---- | ---------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| 0001 | 2026-08-12 | accepted           | [Money is stored as integer cents](0001-money-is-stored-as-integer-cents.md)                                                         |
| 0002 | 2026-08-12 | accepted           | [The sign lives in the category, not in the amount](0002-the-sign-lives-in-the-category.md)                                          |
| 0003 | 2026-08-12 | accepted           | [An unknown pot instead of a nullable column](0003-an-unknown-pot-instead-of-a-nullable-column.md)                                   |
| 0004 | 2026-08-12 | accepted           | [`created_by` is a security field, not who paid](0004-created-by-is-a-security-field-not-who-paid.md)                                |
| 0005 | 2026-08-12 | accepted           | [Demo data mirrors the schema](0005-demo-data-mirrors-the-schema.md)                                                                 |
| 0006 | 2026-08-12 | accepted           | [pnpm runs no lifecycle scripts by default](0006-pnpm-runs-no-lifecycle-scripts-by-default.md)                                       |
| 0007 | 2026-08-12 | accepted           | [Releases wait before they are installed](0007-releases-wait-before-they-are-installed.md)                                           |
| 0008 | 2026-08-12 | proposed           | [Demo mode shares the pages of live mode](0008-demo-mode-shares-the-pages-of-live-mode.md)                                           |
| 0009 | 2026-08-12 | accepted           | [Tests live in a top-level folder](0009-tests-live-in-a-top-level-folder.md)                                                         |
| 0010 | 2026-08-12 | accepted           | [Entered data is never lost to an error](0010-entered-data-is-never-lost-to-an-error.md)                                             |
| 0011 | 2026-08-20 | accepted           | [Category ids are chosen, never derived from the name](0011-category-ids-are-chosen-never-derived-from-the-name.md)                  |
| 0012 | 2026-08-20 | accepted           | [Category colours are validated, not picked by eye](0012-category-colours-are-validated-not-picked-by-eye.md)                        |
| 0013 | 2026-08-20 | accepted           | [An account is a pot of money](0013-an-account-is-a-pot-of-money.md)                                                                 |
| 0014 | 2026-08-20 | accepted           | [Account ids are stable slugs, not uuids](0014-account-ids-are-stable-slugs-not-uuids.md)                                            |
| 0015 | 2026-08-20 | accepted           | [Real household data never enters the repository](0015-real-household-data-never-enters-the-repository.md)                           |
| 0016 | 2026-08-20 | accepted           | [Money moving inside the household is not recorded](0016-money-moving-inside-the-household-is-not-recorded.md)                       |
| 0017 | 2026-08-21 | proposed           | [Live changes propagate without a reload](0017-live-changes-propagate-without-a-reload.md)                                           |
| 0018 | 2026-08-21 | accepted           | [The demo loader waits](0018-the-demo-loader-waits.md)                                                                               |
| 0019 | 2026-08-21 | accepted           | [The whole test suite runs in one environment](0019-the-whole-test-suite-runs-in-one-environment.md)                                 |
| 0020 | 2026-08-21 | accepted           | [Framework-dependent tests live in their own folder](0020-framework-dependent-tests-live-in-their-own-folder.md)                     |
| 0021 | 2026-08-25 | accepted           | [Failures are state, not exceptions](0021-failures-are-state-not-exceptions.md)                                                      |
| 0022 | 2026-08-25 | accepted           | [Imports use the alias where a TypeScript project resolves it](0022-imports-use-the-alias-where-a-typescript-project-resolves-it.md) |
| 0023 | 2026-08-27 | accepted           | [The write interface takes only what a form can supply](0023-the-write-interface-takes-only-what-a-form-can-supply.md)               |
| 0024 | 2026-09-07 | accepted           | [Logic leaves the component](0024-logic-leaves-the-component.md)                                                                     |
| 0025 | 2026-09-07 | accepted           | [Routing is introduced before it is needed](0025-routing-is-introduced-before-it-is-needed.md)                                       |
| 0026 | 2026-09-07 | accepted           | [The transaction form lives in a dialog](0026-the-transaction-form-lives-in-a-dialog.md)                                             |
| 0027 | 2026-09-07 | accepted           | [Categories and accounts are reached through composables](0027-categories-and-accounts-are-reached-through-composables.md)           |
| 0028 | 2026-09-07 | accepted           | [Shared state lives in module scope, not in a store](0028-shared-state-lives-in-module-scope-not-in-a-store.md)                      |
| 0029 | 2026-09-07 | accepted           | [Named accessors instead of a general filter](0029-named-accessors-instead-of-a-general-filter.md)                                   |
| 0030 | 2026-09-07 | accepted           | [Four device sizes, not mobile-first](0030-four-device-sizes-not-mobile-first.md)                                                    |
| 0031 | 2026-09-07 | accepted           | [Accessibility targets WCAG 2.2 Level AA](0031-accessibility-targets-wcag-2-2-level-aa.md)                                           |
| 0032 | 2026-09-08 | accepted           | [Appearance comes from props](0032-appearance-comes-from-props.md)                                                                   |
| 0033 | 2026-09-09 | accepted           | [Who is signed in is its own composable](0033-who-is-signed-in-is-its-own-composable.md)                                             |
| 0034 | 2026-09-10 | accepted           | [Calculation is separated from input and output](0034-calculation-is-separated-from-input-and-output.md)                             |
| 0035 | 2026-09-11 | accepted           | [A row shows four things](0035-a-row-shows-four-things.md)                                                                           |
| 0036 | 2026-09-14 | accepted           | [The whole row is the control](0036-the-whole-row-is-the-control.md)                                                                 |
| 0037 | 2026-09-14 | accepted           | [Deleting lives only in the dialog](0037-deleting-lives-only-in-the-dialog.md)                                                       |
| 0038 | 2026-09-14 | accepted           | [The list has one appearance](0038-the-list-has-one-appearance.md)                                                                   |
| 0039 | 2026-09-14 | superseded by 0051 | [View filters wait](0039-view-filters-wait.md)                                                                                       |
| 0040 | 2026-09-14 | accepted           | [The special states come from the framework](0040-the-special-states-come-from-the-framework.md)                                     |
| 0041 | 2026-09-29 | accepted           | [Someone else's transaction shows no edit button](0041-someone-elses-transaction-shows-no-edit-button.md)                            |
| 0042 | 2026-10-20 | accepted           | [Saving an edit returns to the transaction](0042-saving-an-edit-returns-to-the-transaction.md)                                       |
| 0043 | 2026-10-20 | accepted           | [The discard question compares entered text](0043-the-discard-question-compares-entered-text.md)                                     |
| 0044 | 2026-10-20 | accepted           | [Escape and a click outside go back one step](0044-escape-and-a-click-outside-go-back-one-step.md)                                   |
| 0045 | 2026-10-23 | accepted           | [Deleting starts from the edit state](0045-deleting-starts-from-the-edit-state.md)                                                   |
| 0046 | 2026-10-23 | accepted           | [An icon-only button is a native button](0046-an-icon-only-button-is-a-native-button.md)                                             |
| 0047 | 2026-10-23 | accepted           | [After a delete the focus moves to the new-entry button](0047-after-a-delete-the-focus-moves-to-the-new-entry-button.md)             |
| 0048 | 2026-10-23 | accepted           | [Enter in a field saves the form](0048-enter-in-a-field-saves-the-form.md)                                                           |
| 0049 | 2026-10-23 | accepted           | [The loading state is announced as text](0049-the-loading-state-is-announced-as-text.md)                                             |
| 0050 | 2026-10-23 | accepted           | [Label contrast is raised through the theme](0050-label-contrast-is-raised-through-the-theme.md)                                     |
| 0051 | 2026-11-20 | accepted           | [The list shows one month at a time](0051-the-list-shows-one-month-at-a-time.md)                                                     |
| 0052 | 2026-11-20 | accepted           | [The page loads what several components show](0052-the-page-loads-what-several-components-show.md)                                   |
| 0053 | 2026-11-20 | accepted           | [A month is a `YYYY-MM` string](0053-a-month-is-a-yyyy-mm-string.md)                                                                 |
| 0054 | 2026-11-20 | accepted           | [The month totals stand above the list](0054-the-month-totals-stand-above-the-list.md)                                               |
| 0055 | 2026-11-20 | accepted           | [The month row stays on one line](0055-the-month-row-stays-on-one-line.md)                                                           |
| 0056 | 2026-11-20 | accepted           | [The view follows a saved transaction into its month](0056-the-view-follows-a-saved-transaction-into-its-month.md)                   |
| 0057 | 2026-11-20 | accepted           | [Focus moves to the label when its control goes](0057-focus-moves-to-the-label-when-its-control-goes.md)                             |
| 0058 | 2026-11-20 | accepted           | [The framework speaks German](0058-the-framework-speaks-german.md)                                                                   |
| 0059 | 2026-12-03 | accepted           | [Demo data moves with the calendar](0059-demo-data-moves-with-the-calendar.md)                                                       |
| 0060 | 2026-12-04 | accepted           | [Every expense category gets a bar measured against the whole](0060-every-expense-category-gets-a-bar-measured-against-the-whole.md) |
| 0061 | 2026-12-04 | accepted           | [The shares can be hidden and shown in percent, euros or both](0061-the-shares-can-be-hidden-and-shown-in-percent-euros-or-both.md)  |
| 0062 | 2026-12-04 | accepted           | [The page is as wide as its content](0062-the-page-is-as-wide-as-its-content.md)                                                     |
