# Example prompts

What ui-taste does with common requests. Use these as-is or as inspiration.

---

### "Build a landing page for my SaaS. Make it feel premium."
1. Runs `detect-stack.mjs`; sees Next.js + Tailwind v4 + shadcn (Base UI).
2. Names the register: **marketing**. Plans sections: hero, logo rail, bento features, testimonial (real or placeholder clearly marked), pricing, FAQ, CTA.
3. Picks **one** hero effect (product screenshot in Magic UI `safari` + `border-beam`), Motion Primitives `text-effect` for the headline, Magic UI `marquee` for logos, `bento-grid` with real UI fragments.
4. Motion budget: entrance choreography once, nothing looping except the marquee (paused on hover and under reduced motion).
5. Runs the review checklist: grayscale hierarchy, 375 px, dark mode, keyboard, licensing.

### "Our dashboard looks generic. Make it feel like Linear - no flashy effects."
Register: **tool**. No L5 libraries. Spacing pass (tighter, grouped), type pass (13-14 px UI text, weight hierarchy, `tabular-nums`), borders-over-shadows surface strategy, one accent color, skeletons that match layout, AutoAnimate for list changes, instant ⌘K.

### "Add a ⌘K command palette."
shadcn `command` (cmdk) in `CommandDialog`, global ⌘K/Ctrl+K listener, visible search button with `Kbd`, groups (Recent / Navigation / Actions), `keywords` aliases, near-instant open, server search with `shouldFilter={false}` if data is remote.

### "Make all my shadcn components animated, consistently."
Animate UI path: `npm i @animate-ui/react motion`, `npx @animate-ui/cli@latest animate all --dry-run`, review diff, run it. Wraps the app in `MotionConfig reducedMotion="user"`. Keeps ⌘K fast.

### "Hero with a WebGL background that won't kill mobile."
React Bits background (`-TS-TW` variant) via `next/dynamic({ ssr: false })`, brand colors passed as props, lowered DPR on mobile, paused off-screen, CSS gradient fallback for reduced motion and before hydration. Headline stays server-rendered text.

### "Review the motion on this page."
Uses `review-checklist.md` → findings as *severity - location - problem - fix*: e.g. "must - `Card.tsx` - `hover:scale-105` on 24 grid items - remove scale, use border/shadow change", "should - `Hero.tsx` - 900 ms ease-in entrance - 500 ms ease-out, start 16 px lower".

### "Scroll-driven product story like Apple's pages."
Register: **expressive**. GSAP + ScrollTrigger + SplitText via `useGSAP`, 1-2 pinned sections with `scrub: 0.6`, `gsap.matchMedia()` for mobile and reduced motion; Motion stays responsible for the rest of the app UI.

### "Toast when saving, with undo for delete."
Base UI project → shadcn `toast`; Radix project → Sonner `toast.promise` for save and an "Undo" action on delete. Inline errors for validation, not toasts.

### "Settings page."
Tabs + `FieldGroup` forms + sticky save bar that appears when dirty + `AlertDialog` for destructive actions + `toast` on save. Motion: subtle; optionally Animate UI for tabs/switches.

### "Mobile filters panel."
Responsive pattern: `Dialog` on desktop, `Drawer` on mobile with the same inner form. Base UI drawer on Base UI projects, Vaul on Radix projects. 2 snap points max.
