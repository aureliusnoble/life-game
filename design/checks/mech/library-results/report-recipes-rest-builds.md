# Report: the last three recipes, and the builds

From the agent that wrote `library/recipes-rest.js` and `library/builds.js`, 28 November. Kept as it was handed back, for step 3.4.

26 entries: 3 recipes, 23 builds (every build named in `design/body.md` section 12). All 26 can be written and fit. 22 do what they say, 19 pay, 18 pass all four (1 of 3 recipes, 17 of 23 builds).

**Pass:** Choosy courtship, Sprinter, Tank, Giant, Stinger, Lookout, Tiptoe, Tongue ambusher, Urchin, Shell-cracker, Bulk grazer, Swarm, Clinging pack, Slime body, Carrier, Night hunter, Tail-dropper, Two-form species.

| Entry | Fails | Reason |
|---|---|---|
| Nesting ground | does | "see cover → approach" stops about two steps outside the cover, so most females are never covered and never lay (2.5 of 12 lay in the busiest patch) |
| Choosing a target | does, pays | Bond then head off catches 1.6 of 16; approach the nearest 3.3; head off the nearest 4.1. A hunter stays bound to prey it has killed |
| Ghost | does, pays | 340 of 700 beats against 633 for the plain animal that runs. Creeping to food is too fast for camouflage to work |
| Rider | does, pays | 0 bites of food. A bite on a living carrier feeds the biter nothing |
| Mite | pays | In a thicket the plain body also outlives the hunter (600 against 600) |
| Wintering sleeper | pays | The plain body that also sleeps survives as well (4 against 4). Sleep is nearly free, so fat adds nothing |
| Wader | pays | 78 bites against 67, inside the noise |
| Caste species | pays | 24 more of them, against 78 for six plain animals that each lay. The open finding on one breeder with helpers |

## The three recipes against the document's own test

- **Choosy courtship** passes on 20 maps: 94 for the bond, 84 close by, 78 in sight, 48 accepts any. The order matches the document's (100, 77, 66, 50).
- **Nesting ground** fails, and not as the document's test first did. The scent rows seem to pay (2.5 against 1.0) but for the wrong reason: approach to a scent has no arrival, so it carries females into cover.
- **Choosing a target** fails where the document had Bond a tenth better. Heading off the nearest beats approaching it, and the lone one does worst, as in the document.

## Gaps in the notation reader

1. Two settings in one pair of brackets stop it: "(strong, sprinting)" throws, because commas become spaces before the settings are split.
2. "feel movement" is read as a feeling called movement. It is never true, and "written" does not report it.
3. A Female, Male or form block never ends in a text that is indented throughout. Shared rows have to come before the first block.
4. An entry whose `run` throws crashes the whole report: `report()` reads `r.over`, which the fallback record lacks.

## Missing words or mechanics

- Feeding on a carrier (`social.md` section 11: "a small, slow bite takes food from the carrier without wounding it badly"). One rider made 11 bites, ate 0 meals, and killed a size-1.5 carrier in 104 beats.
- Slime drying out. "Has to stay wet" costs nothing.
- Size gating coarse food. Only gut share counts: the smallest body with the same gut ate 22.0 bites against 22.4.
- A change of form taking longer the more the bodies differ. It is a fixed 200 beats.
- No word for "the one I carry is grown". Carrier uses "touch no young → drop".

## Suspected faults in the rig

1. Approach to a place stops short of it. Arrival is measured to the edge. A lone gravid female was covered on 0 of 600 beats, 2.3 from the edge; 85 of 120 females ended within three steps of a patch, still gravid. This also blocks any "run to a crevice" behaviour.
2. Wanting to mate is not tied to a partner. `mate()` checks only `tg.wants`. 4 of 23 matings in the Bond design went to males that never display.
3. A male that displays cannot feed. Show sets his facing, and he walks the way he faces. May be intended.
4. A follower stands in the blind arc of side eyes. A consequence, not a fault.
5. A Bond stays on a dead creature while anything keeps its mood raised. Hunters spent 17% of beats bound to dead prey.
6. "touch a young one" always finds the one already in the pouch. A pouch that carries 3 held 1. Carried creatures are not left out of notices, as carried items are.
7. Camouflage stops above 0.25 of top speed, and a creep is 0.35. `body.md` says "still or creeping".
8. Sleep costs about a ninth of standing still. A winter takes an eighth to a fifth of a plain store.

## Too vague in the sources

- "Choosing a target" has no program; taken from `moodsim.js`.
- The eight builds from draft 1 are defined only in old check scripts; brought up to the current sheet.
- "Rider: lives on a larger animal" could mean parasite or hitchhiker. Written as the parasite.
- Courtship and nesting give no bodies and no way to become gravid. The setting clears or sets gravid, as the old test did.

## Settings changed from the documents'

Courtship has 5 females and 3+3 males for 2000 beats (document: 10, 6+6, 4000); target has 2 hunters and 16 prey for 1000 beats (document: 3, 24, 1500).
