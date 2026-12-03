# Philosophy

## What "taste" means here

Taste is not a style. It's the ability to **choose** - and to explain the choice. ui-taste encodes choices that experienced design engineers make without thinking:

1. **Function, then feel, then flourish.** An interface that only works when animated is broken. Motion is the last 10%.
2. **Restraint compounds.** One hero effect is memorable; five are noise. Each added effect lowers the value of the others.
3. **Frequency decides motion.** Something seen a hundred times a day must be fast and quiet. Something seen once may be theatrical.
4. **Use the system.** Tokens, components and registries exist so every screen speaks the same language. Hand-rolled one-offs are where inconsistency and accessibility bugs come from.
5. **Every state is design.** Empty, loading, error and success states are where products feel finished or unfinished.
6. **Content is design.** Fake logos and lorem ipsum make even good layouts feel fake.

## Why an orchestrator, not another component library

There are already excellent libraries - 13 of them are covered here. The problem agents have is not access to components; it's **selection and proportion**: they add a WebGL background to a settings page, stagger a table, or wrap every card in a border beam. ui-taste sits above the libraries and makes those calls.

## Why layers

```
L5 animated components   Animate UI · Motion Primitives · Magic UI · React Bits
L4 motion engines        AutoAnimate < Motion < GSAP
L3 specialists           Sonner · Vaul · cmdk
L2 system                shadcn/ui · coss ui / Origin UI
L1 primitives            Base UI · Radix · React Aria
L0 platform              CSS · View Transitions · @starting-style
```

Always solve a problem at the lowest layer that can solve it. Lower layers are faster, more accessible and easier to maintain. Higher layers are for moments that earn them.

## Why registers

"Good design" depends on context. A dashboard and a launch page have opposite needs (density vs. whitespace, speed vs. spectacle). Naming the register - tool, product, editorial, marketing, expressive - before designing prevents the most common failure: marketing effects on tool surfaces.

## Why verified facts

The UI ecosystem moves fast. Recently: shadcn switched its default primitives to Base UI, Motion shipped v13 and v14, GSAP became fully free, Origin UI became coss, Vaul went unmaintained. A skill that teaches stale APIs makes agents confidently wrong. ui-taste's library files were written against the source of each repo, ship a script to fetch current source, and tell the agent to verify before guessing.
