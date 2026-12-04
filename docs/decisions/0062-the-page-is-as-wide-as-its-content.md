# 0062 — The page is as wide as its content

**Status:** accepted
**Date:** 2026-12-04

## Context

The framework's container grows to 1800 pixels. The list stays at 800. Gaps and uneven edges
appeared.

## Decision

The page is at most 1250 pixels wide and centred. Below 1280 pixels it is as wide as the list.

## Consequences

Below 1280 pixels everything shares one right edge. On large screens only the margins grow.
