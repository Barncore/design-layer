# Design Layer

**A UI/UX fieldbook for Codex.** Open it at the decision in front of you, whether that's the character of a whole site or the moment a filter loses your place.

A collection of objects might be a visual index, a sequence of encounters or a way to compare the smallest differences. Each possibility changes what fills the first screen, how someone moves around and what survives a narrow window. Design Layer gives the model material for making those choices. You can ask for a finished result without having to specify the typography, mechanics or style first.

## Dip into the fieldbook

- [Start with a question](skills/design-router/references/design-parameters.md) or browse all 86 design dimensions and [44 original references](skills/design-router/references/design-parameters/sources.md).
- [Read the brief another way](skills/design-router/references/creative-philosophy.md), explore [the shape of the experience](skills/design-explore/references/forms.md) or borrow a [visual relationship](skills/design-explore/references/visual-language.md) from another discipline.
- Look at [where effort goes](skills/design-router/references/ux-decisions.md), [how words change behaviour](skills/design-execute/references/interface-copy.md) or [what an effect is called](skills/design-explore/references/motion-language.md).
- Carry a [chosen idea](skills/design-execute/references/concept-fidelity.md) through [a series of images](skills/design-execute/references/image-sets.md), awkward data and [interruptions](skills/design-audit/references/stress-cases.md).

For a surprise, ask Design Explore to draw two prompts from the fieldbook. Only the prompts are random. The design still answers to the project. A specific brief, a conventional interface or an existing design system can be exactly right.

This edition adapts ideas from [Interface Craft](https://github.com/Barncore/interface-craft/tree/48515d63ff468a34f5e6d6605b4879ae312b3c0d) for Codex. It keeps deep discovery available and lets a question, review or small fix go straight to the work. The [lineage notes](docs/lineage.md) explain the choices. For documents, slides, charts and images, the host's format tools handle production.

## Start using it

You need a local Codex environment that supports plugins and can read project files. The included helpers use Node.js 22 or later, with no npm dependencies. Image generation and browser inspection use capabilities available in your host; they are not supplied by this repository.

Add this repository as a marketplace:

```text
codex plugin marketplace add Barncore/design-layer
```

Install **Design Layer** from that marketplace in your plugin browser, then begin a new task. In CLI versions that support direct installation:

```text
codex plugin add design-layer@design-layer
```

See [installation and compatibility](docs/installation.md) for local setup, platform limits and the difference between a GitHub release and directory listing.

Start with `$design-router` or name a specialist. For example,

> Use $design-router to explain why this queue feels slow even though it loads instantly. Keep it read-only.

> Use $design-explore to show two genuinely different ways into this collection. Keep the photos and the captions. Recommend one.

> Use $design-execute to make the selected direction work on a phone, including long titles and the trip back from an item.

## When you want to develop the brief together

Ask for the [intent interview](skills/design-router/references/intent-interview.md). Deeper discovery can move from a real episode to competing interpretations to something you can react to. Depending on the question, that might be a visual, a working fragment or a short walkthrough. You can combine ideas, correct the premise or delegate the choice. Liking the atmosphere of a study leaves its incidental details open.

An ongoing discovery brief keeps decisions, reasons and open questions separate. A quick lookup or one-off suggestion stays in conversation. No fixed interview length, image quota or extra reviewer is required.

## The eight skills

| Skill | Use it for | Result |
| --- | --- | --- |
| `design-router` | Looking up a design question or finding the right skill | A direct answer or focused route into the work |
| `design-explore` | Developing a direction or comparing controlled variants | Concrete alternatives and a reasoned recommendation |
| `design-execute` | Building or materially refining a visible artifact | Implemented work with relevant states and verification |
| `design-audit` | Checking correctness, accessibility and operating limits | Evidence-backed defects, contextual warnings and untested areas |
| `design-critique` | Judging hierarchy, character, coherence and experience | A read-only diagnosis and focused refinement advice |
| `design-feedback` | Recording explicit selections, rejections and reactions | An event record, project guidance and optional preference proposals |
| `design-deslop` | Cleaning introduced code, copy or visual clutter | A smaller, clearer change that preserves intentional craft |
| `design-live` | Selecting an element in a local browser and trying edits | Scoped live variants, using the optional Windows tool |

Only relevant skills and references are loaded. The supporting repertoire covers frontend and motion mechanics, optical and typographic detail, translating reactions into changes, concept fidelity, native platform considerations, and component/effect families. 21st.dev supplies optional component examples; Designeer broadens discovery across inspiration, motion, shaders, 3D, typography, reading and practitioners. The agent follows promising entries to their original examples or documentation and keeps selected sources and reasons in the project brief. Recent adds curated visual work, individual design studies and galleries for websites, app icons, app screenshots and OG images. These sources work through ordinary browsing; available browser queries are optional.

## Context and feedback

The agent reads whichever project materials exist. `PRODUCT.md` describes the product, `DESIGN.md` holds approved design decisions, and `DESIGN-BRIEF.md` carries the evolving discovery brief. These files are conventions, not prerequisites that must all be filled before work can begin.

Explicit feedback can be saved in `.design-layer/events.jsonl`. Corrections are appended; they do not erase the earlier record. A helper derives project guidance from active feedback. Another can propose broader preferences from repeated evidence, but never changes a global profile itself. This is ordinary file-based continuity, not model training or a background memory service.

Optional personal preferences live outside the plugin and are read-only. The shipped configuration contains no profile or personal paths. See [configuration and data handling](docs/configuration.md) for authority, files, write boundaries and setup.

## Tools, evidence and limits

Most of Design Layer is guidance followed by the active agent. It does not start a background agent, enforce every instruction through software, or replace judgment with an originality score.

The optional Impeccable engine is bundled for **Windows x64 only**. It adds supplementary source/browser detection and experimental local live editing. Its notices and exact package/binary identifiers are retained. The ordinary design, critique and audit guidance does not require it.

Testing has covered helper behavior, package structure and a bounded Windows detector/live-edit pilot. That pilot also exposed limitations, including a missed unlabelled input and cleanup risks with minified HTML. Broad framework compatibility and consistent creative improvement are not established. See [validation and known limits](docs/validation.md).

There is no bundled MCP server, API key, hook or automatic dependency installer. Normal host subscriptions, image-tool access and project dependencies remain separate.

## Design parameter field guide

The plugin includes an [86-parameter field guide](skills/design-router/references/design-parameters.md) across composition, spacing, typography, colour, imagery, material, motion, interaction, navigation, narrative, generative rules and adaptation. Exploration, execution and critique use the relevant domains to make project-specific choices. It is the agent's working repertoire, not a taste questionnaire or a fixed visual recipe. All 44 public source references are retained; no personal reactions or remote media are bundled.

## Additional craft references

Palette and theme work can use OKLCH, gamut and semantic-role guidance. Gesture work can use direct manipulation and velocity-aware settling. Exploration can compare full-size interactive variants and use motion vocabulary to interpret reference effects. Selected User Interface Wiki principles cover measured containers, exit lifecycles, optional sound, prefetching and icon/type details. Each reference loads only when relevant; no additional skill pack or extraction tool is installed by these instructions.

## Development and lineage

Run the portable package and helper checks from this checkout:

```text
node scripts/check-package.mjs
node --test tests/public-release.test.mjs
```

Read the [lineage map](docs/lineage.md) for sources and adaptations, the [architecture](docs/architecture.md) for how the parts connect, and [NOTICE.md](NOTICE.md) for attribution. Contributions should preserve project-led judgment, honest evidence boundaries and the distinction between user intent and an agent's inference.

Design Layer's own code and documentation are licensed under [Apache 2.0](LICENSE). Third-party material retains its stated licence and notices. Source credits describe influence and do not imply endorsement.
