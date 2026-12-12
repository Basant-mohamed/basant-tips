---
title: "مبدأ المسؤولية الواحدة في 5 دقايق"
description: "إيه هو مبدأ Single Responsibility، وإزاي تعرف إن الكلاس بتاعك بيعمل حاجات كتير، وتصلحه خطوة بخطوة."
date: "2026-12-12"
pillar: "code-quality"
---

أول حرف في SOLID هو **S**: مبدأ المسؤولية الواحدة (Single Responsibility Principle).

الفكرة ببساطة: **الكلاس يكون له سبب واحد بس يخليه يتغير.**

## علامات إن الكلاس بيعمل حاجات كتير

- اسمه فيه كلمة زي `Manager` أو `Helper` أو `And`.
- لما تعدل طريقة الحفظ في الداتابيز، لازم تفتح نفس الكلاس اللي فيه حسابات الفاتورة.
- ملف طويل جدًا وصعب تكتب له Unit Test.

## مثال

```ts
class InvoiceService {
  calculateTotal(items: Item[]) { /* ... */ }
  saveToDatabase(invoice: Invoice) { /* ... */ }
  sendEmail(invoice: Invoice) { /* ... */ }
}
```

الكلاس ده عنده تلات أسباب للتغيير: الحسابات، والتخزين، والإيميل. الأحسن نقسمه:

```ts
class InvoiceCalculator { calculateTotal(items: Item[]) { /* ... */ } }
class InvoiceRepository { save(invoice: Invoice) { /* ... */ } }
class InvoiceNotifier { send(invoice: Invoice) { /* ... */ } }
```

## النصيحة

متقسمش عشان تقسم وبس. اسأل نفسك: **مين الشخص أو الجزء من البيزنس اللي ممكن يطلب تغيير هنا؟** لو الإجابة أكتر من واحد، ساعتها قسّم.
