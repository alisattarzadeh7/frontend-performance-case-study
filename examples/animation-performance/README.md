# Animation performance

[`RevealCard.tsx`](RevealCard.tsx) uses Framer Motion to animate `opacity` and `transform` inside a stable layout box. It uses `useReducedMotion` to disable travel for people who prefer less motion. A transform is generally less likely to trigger layout than animating geometry, but large layers can still consume GPU memory. Profile actual devices and avoid animating meaningful content in a way that delays reading or interaction.
