# Report, second round: the recipes; day and year, breeding and raising young

Kept as the agent handed it back, 28 November, for step 3.4.

SECOND ROUND OF 3.4: recipes.js, recipes-rest.js, atlas-year-breed-young.js (all in /home/user/life-game/design/checks/mech/library/)

PASS NOW: recipes 4 of 5 (was 3). recipes-rest 2 of 3 (was 1). atlas-year-breed-young 16 of 25 (was 9). Together 22 of 33.
BY `settled`, the 20 that were failing: fair setting 8, reworked 1, needs 9, cut 2. All 20 carry `settled` and `why`. No entry has a `brain` or `gap` left.

| Entry | Settled | Now | Why, in a line |
|---|---|---|---|
| Torn between food and fear | fair setting | ok | Count was bites, which measures appetite. Now beats lived (the document's own "alive at the end"), ground 100 across: 2905 of 3000 against 713 no fear, 966 always away |
| Pack hunt on big prey | needs | FAIL | Attack on sight does as well: prey killed on 19 maps of 30 with 6.2 of 8 left, pack 20 with 6.8. Long-reach prey kills four as easily as one (0.5 left) |
| Nesting ground | fair setting | ok | Scent glands, patches 40 out, females come one at a time: 12 of 12 in one patch against 4 |
| Choosing a target | cut | FAIL | Locking on catches 3.7 of 16, heading off the nearest 4.1. The nearest is always at least as easy; holds in the game without a confusion rule |
| Night habits | fair setting | ok | Only the maps changed, 10 to 30: 1141 beats against 948 and 959 |
| Shared roosts | fair setting | ok | They now share one feeding ground: 6 of 6 together against 3.7 |
| Basking | needs | FAIL | Sun is 0.09 warmer than cover; no line the rig reads falls between |
| Huddling | fair setting | ok | They began touching by accident (plainer 4.9). Now scattered over 40 steps at dusk: 5 against 2.3 and 0 |
| Breeding all at once | needs | FAIL | Hurry does not close a gap: 2.2 of six as written, 3.1 with a correction, 1.9 with none, after twelve rounds |
| Finding mates | fair setting | ok | Bar only, 3 to 2: 2.9 matings against 1.3 |
| Contests | needs | FAIL | As written the big male loses by it: 18 in a hundred against 43 with no rule (thirty maps). Giving way alone: 45 |
| Gathering to display | needs | FAIL | Corrected it does it (6 matings; 0.1 as written), but males that call and never gather get 6.5 |
| Hanging about a displayer | needs | FAIL | 4.7 matings against 4.6 not hanging about (twenty maps) |
| Guarding a mate | reworked | ok | 100 in a hundred of her later matings, against 21 as written, 45 no guarding, 51 staying with no threat |
| Breeding alone | needs | FAIL | Under "alone" nobody mates, so the condition only holds laying back (38.6 against 57.6) |
| A last effort | needs | FAIL | Laying never takes her below 0.3 of her store, so restraint buys nothing (59, 59.4, 62.3) |
| Feeding young | fair setting | ok | Food a walk off with a hunter of small things at it; unfed or self-feeding broods all die. Bar 4 to 1: 1.4 of six |
| Begging | fair setting | ok | Same setting, bar 5 to 2, thirty maps: 2.6 against 1.4 fed nearest and 0.1 self-feeding |
| Helpers | needs | FAIL | 0.6 of six against 0 and 0. A helper stands by the nearest young one once it is full |
| Throwing out strangers' eggs | cut | FAIL | Eating them saves all four of the clutch; carrying them off saves none. Any body can eat an egg |

Winter sleep and Carrying young already passed from the rule fixes; only their stale notes were rewritten.

A. WORKAROUNDS REMOVED. Laying in another's nest: `brain` and `gap` dropped, tested as text (10.7 against 3.2). Sitting on eggs now says "my egg" (14.4 against 5.4). Guarding eggs now says "my egg" and "(strong, sprinting)" (42.2 against 27.2 and 27.2). Contests and Helpers use two kinds in one notice.

REWORKED, FOR THE DOCUMENT
- Guarding a mate (atlas row). Source: "see my Mate one → stay near; near male → show threat". Corrected: "see my Mate one → stay near; always → show "threat", only when Mate; see male showing "threat" → move away (strong), not when Mate". The row never said who gives way.
Corrections recorded inside entries that still fail:
- Gathering to display: add for females "hear "Lek" → approach, only when fertile". Eyes alone cannot find three males at once.
- Breeding all at once: "see my kind showing → hurry Ready, not when Ready, not when Spent", with "Spent: lingers a long time" raised while Ready.
- Contests: drop "see smaller male → approach, show threat". Kept text is "see male bigger than me → move away (strong)".
- Pack hunt: "Brave: lingers briefly" breaks the attack off at the first death. With "lingers a long time" the prey dies on 25 maps of 30, not 20. Not applied to the entry.

STILL NEEDED, EXACTLY
1. Sun that warms a body: about 0.3 over shade by day (now 0.09, since cover is given 0.15). Basking.
2. A hurry that closes a gap between rhythms, acting only on one about to come on. Breeding all at once.
3. A threat that can be shown without turning the body to each rival; grown males that differ in size without a second form. Contests.
4. Males that differ, and a gain to the female from the better one. Gathering to display.
5. A way for another male to take a mating from a female that came for the displayer (as Sneaks). Hanging about.
6. A way of breeding that mates when it can and lays unfathered eggs when the instinct says so. Breeding alone.
7. A cost of laying while hungry that falls on the layer or her eggs. A last effort.
8. "hungry", of another: "a young one hungry". Helpers, and it would lift Feeding young.
9. Numbers that protect: a body just bitten by one attacker is slower to strike another. Pack hunt.

RIG: BELIEVED STILL AT FAULT
- A display aimed at something turns the body to it, and the body then walks that way. Contests: 18 to 22 in a hundred with a display, 43 to 46 without. Guarding a mate: 36 with the aimed threat, 100 with it unaimed.
- "sometimes" has no seed: it depends on the beat and the creature's id only. Torn's first setting gave a mean of exactly 2428 beats in three different configurations.
- Smelling marks leads to the weighted middle of all marks in reach. Two equally marked places 40 apart put that middle on open ground between them. Worked out by hand from senses.js, not run.
- give(): a carried piece is still handed to a young one that is full, which holds or drops it. About 10 deliveries in 2000 beats keep 1.4 to 2.4 of six alive.
- A bigger body is touched from farther off (reaches() adds the target's size): one big male of four gets 43 to 46 in a hundred with no rule. Read, not run.
- Under cover by day still feels dark.

WHAT YOU SHOULD CHECK
- Bars lowered under C: Finding mates 3 to 2, Begging 5 to 2, Feeding young 4 to 1, Helpers 4 to 1 (still fails). Feeding young at 1.4 of six is a weak pass; overrule if you want a third of a brood.
- Helpers fell from 1.4 to 0.6 when the stand-in hunter changed from one that sat on the food to one that holds still. Not traced. Helpers that feed only begging young did worse (0.5), also not traced.
- Contests was not tried with one female, where it would most likely pay.
- Choosing a target takes 12 seconds (five versions); I left its setting alone. Pack hunt 5.8 s on 30 maps, Breeding all at once 5.1 s.

RAN: each of the three groups with `node design/checks/mechaudit.js library <group>` after its last change; counts above are from those runs. The audit will have rewritten the kept results for these groups.
DID NOT RUN: git, verdicts.js, the other library groups, the five mechanics suites. Edited only the three files. The mark version of Finding mates and the clinging half of Carrying young are still not run.
Three attempts each were used on Pack hunt, Nesting ground, Breeding all at once, Contests, Hanging about, Helpers and the shared nest setting. The later rig change (mating once belongs to the one breeder) touches none of these entries' settings.
Scratch tools and candidates: /tmp/claude-0/-home-user-life-game/73405279-dd2c-5a59-b76a-9bbcd13f137c/scratchpad/r2-year/
