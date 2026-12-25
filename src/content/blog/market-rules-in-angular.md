---
title: 'How Do You Share a Trading UI Across Markets?'
description: 'Where to put market-specific rules when several apps use the same Angular components.'
publishDate: 2026-12-25
draft: false
tags:
  - Angular
  - System Design
  - Trading
---

When Trading.com expanded into Europe and Australia, I built Angular components that both apps could use. Each app had its own trading rules.

Here’s a simple example of how the rules for the same stock might differ across two markets.

| Account | Minimum quantity | Order types   |
| ------- | ---------------- | ------------- |
| A       | 1 share          | Market, limit |
| B       | 10 shares        | Market only   |

You can buy 5 shares with account A. With B, you need at least 10. Should the quantity field know which market you’re trading in?

## What does the form need to know?

It’s easy to add a market check when you build the form for placing an order. Then you need the same check when you let people edit an order.

I’d keep the rules on the server. Both forms ask the same API what’s available for the selected account and stock.

<div role="img" aria-label="The rules API supplies both the new order and edit order forms. Both forms use the same Angular controls." class="not-prose mx-auto my-6 grid max-w-md grid-cols-2 gap-x-4 text-center text-sm font-medium">
  <div class="col-span-2 rounded-lg bg-primary py-3 text-primary-foreground">Trading rules API</div>
  <span class="text-xl text-primary">↓</span>
  <span class="text-xl text-primary">↓</span>
  <div class="rounded-lg border bg-card py-3">New order form</div>
  <div class="rounded-lg border bg-card py-3">Edit order form</div>
  <span class="text-xl text-primary">↓</span>
  <span class="text-xl text-primary">↓</span>
  <div class="col-span-2 rounded-lg border border-primary/40 bg-primary/10 py-3">Shared Angular controls</div>
</div>

Each form passes the minimum to the quantity field and the available order types to the dropdown.

<!-- prettier-ignore -->
```angular-html
<app-quantity
  formControlName="quantity"
  [min]="rules.minQuantity"
/>

<app-order-type
  formControlName="orderType"
  [options]="rules.orderTypes"
/>
```

## What happens if you switch accounts?

Say you’ve entered a limit order for 5 shares in account A. Before submitting it, you switch to B.

I’d disable the submit button while the new rules load. Once they arrive, I’d handle the two fields differently.

- **Keep the 5.** Show “Enter at least 10 shares.” Rounding up to the minimum would double your order.
- **Clear the order type and limit price.** Explain that only market orders are available. Automatically picking the first option in the dropdown would remove the price limit you set.

The server still checks the order when you submit it.

## When would I build something separate?

If a third market has a minimum of 20 shares, the API returns 20 and the same form works. If orders in that market need approval, I’d build the approval step in that app. All three apps can still use the same quantity field.
