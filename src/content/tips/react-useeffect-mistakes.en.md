---
title: "3 common useEffect mistakes"
description: "Mistakes most React developers make with useEffect early on, and how to avoid them."
date: "2026-12-10"
pillar: "front-end"
---

`useEffect` is one of the most misused hooks. Here are 3 mistakes I see often in code review.

## 1. Using it to derive a value from state

```tsx
// ❌
const [fullName, setFullName] = useState("");
useEffect(() => setFullName(first + " " + last), [first, last]);

// ✅
const fullName = first + " " + last;
```

If a value can be computed from props or state, compute it during render. You need neither an effect nor extra state.

## 2. Missing dependencies

If you use a variable inside the effect and leave it out of the dependency array, the effect runs with a stale value. Turn on the `react-hooks/exhaustive-deps` ESLint rule and let it warn you.

## 3. No cleanup

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // ✅ cleanup
}, []);
```

Every subscription, timer or event listener must be removed when the component unmounts, or you get a memory leak.

## The tip

Before writing `useEffect`, ask: **am I syncing this component with something outside React?** If not, you probably don't need it.
