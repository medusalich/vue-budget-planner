# 0060 — Every expense category gets a bar measured against the whole

**Status:** accepted
**Date:** 2026-12-04

## Context

The page shows how a month's expenses divide among ten categories. Rows could follow the amounts
or the category list. Bars could be measured against the largest category or against all expenses.

## Decision

Every expense category gets a row, in the order of the category list, also without bookings. A bar
shows the share of all expenses. Below half a percent it reads `< 1 %`. The track is grey.

## Consequences

Each category keeps its place from month to month. An empty month is no special case. `0 %` means
nothing was booked. The largest category is not necessarily on top.
