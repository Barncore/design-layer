---
name: design-deslop
description: Clean up introduced code, copy or visual clutter while protecting the design and its behaviour. Use for requested simplification of generated changes, within the stated scope.
---

# Design Deslop

Use the current diff or named files and the [cleanup policy](references/deslop-policy.md). Without a reliable baseline, say so and make a conservative source assessment. For a request to diagnose why something feels generic, use [critique](../design-critique/SKILL.md) before assuming removal is the answer.

Ask what breaks if this goes away. A repeated label might be the only context in a filtered view. A decorative interruption might be the whole joke. A wrapper might own clipping, measurement or focus. Protect those jobs and the project's approved decisions, including expressive details.

Remove the introduced material that has no useful role. Examples include an abstraction that hides simpler logic, a line of filler under every heading, or several competing signals for one status. A familiar device alone is weak evidence. If the underlying structure needs a rethink, flag that separately from cleanup.

Check the diff and relevant [audit gates](../design-audit/SKILL.md). Compare representative states before and after. Report the important removals, what you deliberately kept and any unverified behaviour.
