# Frontend mechanics

Work with the project's system, browser targets and available assets. For a new surface, settle the relationships that carry the idea into code. Which sizes should track each other? What stays aligned across components? Which area can change freely with content? Reuse tokens for shared decisions. A single optical correction can stay local.

## When the layout changes

- **Check the point where the arrangement loses meaning.** A rough measure in characters can be a useful starting width, but the actual headline decides where the line breaks. Try the fallback font as well as the loaded face. Test an intermediate width and a narrow parent in a wide page.
- **Follow the space budget.** Which item has intrinsic size, which may wrap, which should stay reachable? A flexible track may need `minmax(0, 1fr)` or its child `min-inline-size: 0`. Allow a long identifier to wrap locally. Blanket clipping can hide focus rings and leave invisible controls reachable.
- **Preserve comparisons.** Stacking a table into separate cards can put the numbers being compared screens apart. Consider a pinned label, a deliberate scroll region or a smaller choice of columns with full detail available. Test zoom and keyboard movement through that region.
- **Treat overlays as part of the layout.** A sticky bar can hide a focused target. A keyboard can cover the only exit. A panel used alongside the work needs different focus and scroll behaviour from a blocking dialog. Check opening, dismissal, return focus and the first interaction underneath.

## When behaviour changes

Use real links for destinations and native controls for actions where they fit. Preserve browser actions, paste, visible labels, accessible names, focus, keyboard order and zoom. Hover can enrich a path that's already usable by touch and keyboard. Keep updates understandable without colour or movement alone.

For a form, carry values and error context through correction. For a changing collection, keep item identity independent of position. Check that pending and disabled states match the action the system will actually take. See [words and states](interface-copy.md).

When speed matters, trace the operation under representative load before optimising. Compare input response with time to useful content. Watch for synchronous layout work in rapid handlers, a heavy visual layer competing with input, or media arriving late and shifting a target. Reserve space for assets, keep core actions usable while enhancements load and remeasure after the change. Protect focus, search and reading order if rendering only a window of a long list.

For visual review inspect the pixels as well as the structure. Check wide and narrow layouts, focus, touch alternatives, text growth, changing content and reduced effects where they matter. See [stress cases](../../design-audit/references/stress-cases.md).
