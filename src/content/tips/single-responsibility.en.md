---
title: "The Single Responsibility Principle in 5 minutes"
description: "What the Single Responsibility Principle means, how to tell when a class does too much, and how to fix it step by step."
date: "2026-12-12"
pillar: "code-quality"
---

The first letter of SOLID is **S**: the Single Responsibility Principle.

The idea is simple: **a class should have only one reason to change.**

## Signs a class does too much

- Its name contains words like `Manager`, `Helper` or `And`.
- Changing how you save to the database means opening the same class that calculates invoice totals.
- The file is very long and hard to unit test.

## Example

```ts
class InvoiceService {
  calculateTotal(items: Item[]) { /* ... */ }
  saveToDatabase(invoice: Invoice) { /* ... */ }
  sendEmail(invoice: Invoice) { /* ... */ }
}
```

This class has three reasons to change: calculation, storage and email. Split it:

```ts
class InvoiceCalculator { calculateTotal(items: Item[]) { /* ... */ } }
class InvoiceRepository { save(invoice: Invoice) { /* ... */ } }
class InvoiceNotifier { send(invoice: Invoice) { /* ... */ } }
```

## The tip

Don't split just for the sake of splitting. Ask: **who in the business could ask for a change here?** If the answer is more than one person or team, that is when you split.
