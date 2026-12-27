# Naming, choosing and tuning motion

For “what's that called?” lead with the closest established term and the observable clue. Give a near neighbour when it would change what someone asks for. Several effects can coexist. A look alone rarely identifies a particular library or algorithm.

## Where could motion earn its keep?

Look for the instant someone loses the connection between action and result. A growing gap can show where a dragged item will land. A stationary total can be easier to read while the changed row moves into view. A sharp cut can make a break in context deliberate. Sometimes the most useful change is to stop replaying an entrance on every return.

Atmosphere and delight can also be the point. Decide which moments deserve time and which should yield to the next input. Try it several times at working speed, interrupt it and check that the quieter path carries the same information. For timing and implementation see [motion mechanics](../../design-execute/references/motion-mechanics.md).

## Calibrating motion energy

For this comparison keep layout, content, visual tokens and interaction semantics fixed. Consider varying:

- frequency: how often motion occurs
- amplitude: distance, scale, or visual displacement
- duration and rhythm
- choreography: isolated versus orchestrated
- physical character: crisp, fluid, weighted, elastic

Every variant must preserve reduced-motion behavior and static state cues. Do not use animation to disguise latency, weak hierarchy, or unclear interaction. For frequent-use controls, compare repeated use as well as the first impression; let the brief determine the acceptable energy.

## Translate the observed effect

Use vocabulary to identify the mechanism and communicate a choice, without making the user learn a glossary first. Similar appearances can have different causes.

| Description or observed behaviour | Useful distinction |
| --- | --- |
| The panel grows out of its button | An origin-aware transition anchors movement to the trigger; changing transform-origin alone may not reproduce the full spatial relationship. |
| The thumbnail becomes the large image | A shared-element transition preserves apparent identity; a crossfade replaces overlapping content; a morph changes shape. |
| Pulling farther moves it less | Rubber-banding is resistance during input; spring overshoot is settling after release. |
| Items arrive in a wave | Stagger offsets item timing; orchestration coordinates several motions or phases. |
| It moves as I scroll | Scroll-driven progress follows position; a scroll reveal starts when a threshold is crossed. Parallax introduces relative movement across depth layers. |
| The outline draws itself | Stroke reveal traces a path; a mask or clip reveals an area. Choose according to the geometry. |
| The numbers roll into place | A digit ticker moves glyphs; numeric interpolation changes the value. Keep meaning and reading order stable. |
| It feels heavy, then follows through | Response, velocity, damping and secondary settling shape the feel; a longer duration alone may only add latency. |
| A panel follows a flick, then locks to a stop | Inertia carries release velocity. Snapping chooses a destination. A spring can govern how it arrives. |
| The content remains visible while its window moves | A moving mask or clip changes what is revealed. Compare that with movement of the image inside a fixed frame. |
| Something leaves a tail behind a fast gesture | A velocity smear stretches the present image. Temporal feedback retains evidence of past positions. |
| A surface bends or ripples | A changing silhouette suggests deformation. Distortion inside a static outline may be displacement of texture coordinates. |
| One scene holds while the story advances | Pinning keeps the region in view. Scrubbing ties progress to movement. Snapping guides where motion comes to rest. |

An image can suggest an effect but cannot prove its timing, interruption behaviour or implementation. Inspect motion when available. Use [expressive-interaction.md](expressive-interaction.md) for material and spatial effects and [direct-manipulation.md](../../design-execute/references/direct-manipulation.md) for gesture physics. Terms are adaptable reference language, not required wording or a checklist of effects.
