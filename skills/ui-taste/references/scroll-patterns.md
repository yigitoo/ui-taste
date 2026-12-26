# Scroll patterns

Load only when motion is 8 or higher, or the user asked for a pinned or scroll-driven section. One or two per page. Library notes: `libraries/gsap.md`.

Every pattern here needs `gsap` and `@gsap/react`, and is a normal static layout on phones and under reduced motion.

## Enter on scroll

Use this for almost everything. Content is visible without JavaScript in browsers that lack support.

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 0% entry 60%; }
    @keyframes reveal { from { opacity: 0; translate: 0 16px; } }
  }
}
```

Use it on one group per page, not on every section.

## Sticky stack

Cards pin at the top and the next slides over. CSS alone does the stacking:

```css
@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .stack > * { position: sticky; top: 6rem; }
}
```

Each card needs an opaque background and must be shorter than the viewport. No ancestor may set `overflow: hidden`.

## Horizontal pan

The section pins and the track moves sideways as the page scrolls.

```tsx
"use client"
import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function HorizontalPan({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.current!.scrollWidth - wrap.current!.clientWidth)
      gsap.to(track.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top top",              // pin when the section reaches the top, not halfway up
          end: () => `+=${distance()}`,  // scroll length equals travel
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,     // recompute on resize
        },
      })
    })
  }, { scope: wrap })

  return (
    <section ref={wrap} className="overflow-x-auto md:motion-safe:overflow-hidden">
      <div ref={track} className="flex w-max gap-6 md:motion-safe:h-dvh md:motion-safe:items-center">{children}</div>
    </section>
  )
}
```

On phones and under reduced motion it stays a swipeable row. Give focusable cards a visible focus position: tabbing to an off-screen card must bring it into view.

## Failure checks

| Symptom | Cause |
|---|---|
| Animation starts before the section pins | `start` is not `"top top"` |
| Positions wrong after load | Images without dimensions; set them or call `ScrollTrigger.refresh()` |
| Jank | A `scroll` listener or React state per frame; use ScrollTrigger, `useScroll` or CSS timelines |
| Sticky does nothing | An ancestor has `overflow: hidden` |

Test halfway through, in reverse, with a fast flick, and after a resize.
