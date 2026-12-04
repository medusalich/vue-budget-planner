# 0061 — The shares can be hidden and shown in percent, euros or both

**Status:** accepted
**Date:** 2026-12-04

## Context

Entering a purchase needs no shares, reviewing the month does. Below 1280 pixels the list and a
column beside it do not fit.

## Decision

A button shows and hides the shares, a toggle shows them in percent, euros or both. From 1280
pixels the shares stand right of the list and the controls in the month row. Below, the shares are
hidden at first and the controls stand under the totals. Nothing is remembered.

## Consequences

Two arrangements. The bars end flush whatever is shown. A screen reader always hears amount and
share.
