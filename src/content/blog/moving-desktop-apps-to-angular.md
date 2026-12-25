---
title: 'Moving 15+ Desktop Apps to Angular'
description: 'How we moved wealth management tools to the web at Morgan Stanley while keeping the existing APIs.'
publishDate: 2026-12-25
draft: false
tags:
  - Angular
  - TypeScript
  - RxJS
  - AG Grid
---

I worked on the Angular side of the migration, building reusable data grids for brokers. We used AG Grid to display financial data and RxJS to handle live updates.

## Why keep the existing APIs?

Even a small change like renaming a field in an API response can mean shipping another update to a desktop app you’re about to retire.

Keeping the APIs in place let us move one application at a time. Once brokers could open a tool in their browser, we could release updates without installing a new version on every machine.

## What happens when a row moves?

Say a broker sorts a grid by price and selects the fourth row to see its details. A price changes and the selected record moves down to seventh place.

The desktop and web grids can show the same prices in the same order. If the web grid keeps the fourth row selected, the broker is now looking at a different record.

One of the first things I’d look for in the API is a stable ID for each record. The grid can use it to keep the same record selected as rows move. If the API doesn’t return one, that’s a change I’d ask for.
