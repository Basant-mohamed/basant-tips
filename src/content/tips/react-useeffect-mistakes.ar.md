---
title: "3 أخطاء شائعة في useEffect"
description: "أخطاء بيقع فيها معظم مبرمجين React في البداية مع useEffect، وإزاي تتجنبها."
date: "2026-12-10"
pillar: "front-end"
---

`useEffect` من أكتر الـ Hooks اللي بتتستخدم غلط. دي 3 أخطاء بشوفها كتير في الـ Code Review.

## 1. استخدامه لحساب قيمة من الـ state

```tsx
// ❌
const [fullName, setFullName] = useState("");
useEffect(() => setFullName(first + " " + last), [first, last]);

// ✅
const fullName = first + " " + last;
```

لو القيمة ممكن تتحسب من الـ props أو الـ state، احسبها وقت الـ render. مش محتاج effect ولا state زيادة.

## 2. نسيان الـ dependencies

لو استخدمت متغير جوه الـ effect ومش حاطه في الـ dependency array، هتشتغل بقيمة قديمة. فعّل قاعدة `react-hooks/exhaustive-deps` في ESLint وخليها تنبهك.

## 3. عدم التنضيف (cleanup)

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // ✅ تنضيف
}, []);
```

أي اشتراك أو timer أو event listener لازم يتشال لما الكومبوننت يختفي، وإلا هيحصل memory leak.

## النصيحة

قبل ما تكتب `useEffect` اسأل: **هل أنا بزامن الكومبوننت مع حاجة برا React؟** لو لأ، غالبًا مش محتاجه.
