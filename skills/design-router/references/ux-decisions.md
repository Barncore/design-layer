# What work is the interface asking people to do?

Look at the moment before someone opens it and the next thing they have to do outside it. A tidy screen can still make someone copy an identifier, remember a figure across tabs, guess whether an edit stuck or repeat a search after every detour.

## Find and understand

| When people… | Choices worth comparing | What could make the apparent improvement worse? |
| --- | --- | --- |
| Know the item, or only recognise it on sight | Direct jump, search with previews, browse by a recognisable facet, nearby alternatives | A perfect search result can still require a name newcomers don't know. A visual index fails when the distinguishing feature is text. |
| Need an overview, then exceptions | Stable order with differences marked, bring exceptions forward, split queue from context | Live reordering moves the next target. Preserve spatial memory during action and offer a deliberate refresh or jump. |
| Compare across records | Align common attributes, pin a reference, link views by selection, isolate changes | Identical labels can hide different units or time windows. Removing “unchanged” context can hide the significance of a difference. |
| Build a mental model | A worked example, reversible experiment, explanation beside the object, guided sequence | A tour can demonstrate the feature while preventing the user from learning where to find it again. Try leaving and resuming unaided. |

## Act and recover

- **Granularity.** Per item, a selected set, a rule, a saved operation. Bulk work can be the real speedup. Surface the scope including filtered-out items, preview exceptions and preserve failed items for retry. A powerful shortcut needs a visible way in.
- **Initiative.** The user can specify, choose from suggestions, steer a preview or delegate. Put uncertainty, the reason for a suggestion and an override where they change a decision. A confident default helps repetitive work but can conceal a consequential assumption.
- **Commitment.** Live adjustment fits reversible exploration. Staged edits help when several values must agree. For changes that propagate, expose who or what is affected before commitment. Distinguish undoing a local edit from reversing an external consequence.
- **Continuity.** A detour might deserve a peek, a split view or a destination with its own history. Return to the same object, scroll position, focus and draft when that's what “back” means. A shared destination may need durable view state. Keep private data out of shared URLs.
- **Trust over time.** Separate local, pending, confirmed, stale, partial and unknown outcomes where the difference matters. Offer a safe next action for each. If a response is lost, a blind retry may duplicate work. See [copy and feedback](../../design-execute/references/interface-copy.md).

## Where would speed actually come from?

Watch a realistic sequence. Is time going into *finding*, *deciding*, *acting*, *waiting* or *repairing*? A fast response to every click leaves the first two costs untouched. A repeated trip may justify a denser surface or persistent tools. A rare risky action may benefit from deliberate friction.

For example, dispatchers keep opening individual jobs to check whether a vehicle can fit them. A faster drawer changes waiting. Putting the limiting dimensions beside the remaining capacity changes the decision. Preserving the selected jobs as capacity changes prevents repeated work. If the bottleneck is stale estimates, both layouts can still lose.

For an optimisation claim, compare equivalent starting states, data, device and finish conditions. Track a relevant outcome such as time to the correct item, recovery after a mistake, loss of place or input to usable feedback. Count wrong choices and hidden work. A shorter scripted path supports a claim about steps. Real user speed and comprehension need evidence from people. For technical latency separate input response, data ready and usable render. Check a cold start as well as a repeat trip.

Related dimensions include [navigation](design-parameters/navigation.md), [agency](design-parameters/interaction.md), [density](design-parameters/spacing.md) and [adaptation](design-parameters/adaptation.md).
