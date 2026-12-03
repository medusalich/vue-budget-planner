# 0059 — Demo data moves with the calendar

**Status:** accepted
**Date:** 2026-12-03

## Context

Since [0051](0051-the-list-shows-one-month-at-a-time.md) the page opens on the current month. The
demo transactions had fixed dates, so the demo opened on an empty month.

Today's date could be read by the data file itself or passed in by the composable that loads the
data.

## Decision

Demo transactions give a number of months back and a day of the month instead of a date. The date
is worked out from today when the data file loads.

## Consequences

The demo always shows dates around today.

Tests see different dates every day, so that the composable loading the data needs no knowledge of
the demo. The checks on the demo data hold for any date.
