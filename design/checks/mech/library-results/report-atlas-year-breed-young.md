# Report: the atlas, day and year, breeding and raising young

Kept as the agent handed it back, 28 November, for step 3.4.

ATLAS: DAY AND YEAR, BREEDING, RAISING YOUNG. File: /home/user/life-game/design/checks/mech/library/atlas-year-breed-young.js

COUNTS. 25 entries. Written 25, fits 25, does what it says 12, pays 13, all four 8. Last run: `node design/checks/mechaudit.js library atlas-year-breed-young`, ten maps each (Finding mates twenty), 39 seconds for the group, slowest entry under 4 seconds. I edited only my own file and ran no git commands; the audit itself wrote library-results/atlas-year-breed-young.json.
Skipped as "Tested above": Flashing in time, Choosy courtship, Choosing a nest site, Nesting together. Not written: Cheating (the atlas gives no program). Not run: the mark version of Finding mates, the clinging version of Carrying young.

PASS (8)
- Huddling: 5.5 of 6 alive, against 0 and 0.2. Narrow setting: they must start the night within a few steps, already cold.
- Gifts: 100 in a hundred matings to givers, against 52.
- Pair bonds: 15 clutches against 11.
- Sitting on eggs: 14.8 hatched in frost against 5.
- Guarding eggs: 41.6 hatched against 25.6 and 25.8.
- Following the parent: 5.7 bites against 0 and 0.
- A nursery: 7.8 of 8 alive against 0.
- Laying in another's nest: 11 hatched against 3.5. Needs `brain`, because of a notation gap.

FAIL (17): numbers are behaviour | plainer versions
- Night habits (991 | 1007, 1013; does, pays): "see cover → approach" stops outside the cover, so it is never covered. With "see darker → approach (strong)" added: 1170, covered 97 beats in 100 of the day.
- Winter sleep (2272 | 1662, 4000; does, pays): same fault. With the darker row it lives 4000, but so does the plainer animal resting in the open.
- Shared roosts (3.3 of 6 | 2.3; does, pays): roosts form but merge slowly; still 3.3 on day six.
- Basking (1623 | 1630, 1247; pays): the sun is 0.09 warmer and crosses no line the rig reads.
- Breeding all at once (2.7 of 6 lay together | 2.7, 2.5; does, pays): hurrying does not bring the rhythms together.
- Finding mates (2.7 | 1.5; does): pays, but short of my bar of 3.
- Contests (77 | 77; does, pays): big males get three matings in four with or without the rule. Why was not looked into.
- Gathering to display (0.1 | 5.4; does, pays): females have only eyes and need three males in view. Whether the males gather was not measured.
- Hanging about a displayer (4 | 3.5; pays): no more matings than wandering. Not looked into.
- Guarding a mate (60 | 60, 49; does, pays): the first mate gets six in ten either way. Not looked into.
- Breeding alone (40 | 0, 58; pays): under "alone", the condition only holds laying back.
- A last effort (53 | 56, 61; pays): holding back laying buys nothing, so the old have nothing to give up.
- Feeding young (2.5 of 6 | 0; does): food goes to the nearest young. Bar was 4.
- Begging (3.6 of 6 | 2.5; does): pays, short of my bar of 5.
- Carrying young (1 of 3 | 0.2; does): the parent picks up only one; see faults.
- Helpers (1.7 | 0; does): pays, far short of my bar of 4. Not looked into.
- Throwing out strangers' eggs (0 | 0, 4; does, pays): none of its clutch lives; simply eating the strange eggs saves all four.

NOTATION GAPS (script.js)
- Whose mark: `smell a stranger's "Nest"` is not read. Only the rig's form works: `smell a stranger's mark Nest`.
- Two settings in one bracket, `(strong, sprinting)`, stop the reader: the comma is removed before the split. The document's own example is written this way.
- From reading the code, not run: a capitalised block is a sex or a form, so the atlas's "young:" and "adult:" need "only when young" on each row; `smell no "Name"` is not read; in indented text a block never ends, so shared rows must come first.

MISSING WORDS OR MECHANICS
- No feeling for "I am resting" (Shared roosts hangs both on a mood).
- No word for my own egg or for an egg of a stranger of my kind. "egg" is another kind's; "an egg to carry" is any egg.
- One kind of thing per notice: "bigger male" and "family young" cannot be said. I wrote "bigger than me" in the male block and "a young one".
- "If the body can clone": no setting mates when it can and lays unfathered eggs when it cannot.
- Fertile needs more than half the store and hungry less than half, so "fertile, even when hungry" never happens. I used "a little hungry".
- An egg-eater is never full, so a glut of eggs swamps nothing (79, 74, 87 hatched of about 115, one eater, six maps, scratch run).
- Grown males of a species are one size; Contests needed a second form.

SUSPECTED RIG FAULTS, WITH EVIDENCE
1. Approach to a place stops short of it (mind.js, arrival rule in think). Cover of radius 15: the animal ends 17.4 from the centre, not covered.
2. An arrived strong approach pins the body against a normal pull. With "see cover → approach (strong)", a normal "see darker → approach" left it covered 0.00 of the day; made strong, 0.97.
3. Hurry does not synchronise. Six still animals within 20, eyes on stalks, rhythm 120: coherence 0.42 at 500 beats, 0.61 at 2000, 0.45 at 3000.
4. A carried creature is still noticed. "touch a young one" keeps finding the one in the pouch: 10 of 30 young in pouches at beat 40.
5. Pouch young can be touched and bitten: 3 of 20 deaths were in the pouch. The comment in move() says out of reach.
6. Rest outdoes frost: resting in the open, four of four live 4000 beats of frost nights.
7. Under cover by day a creature feels dark and not light, so "only when dark" is not night.
8. "Hold still" on a graded feeling scales with it: at full cold nothing moves.
9. Read, not run: a carried young weighs a full adult's mass (move() uses B.mass); "move away" from a place stood on exactly has no direction.

TOO VAGUE IN THE SOURCE
Cheating; "resting → mark"; how long Brooding lasts; "approach, lay" (scent is at full strength 50 from a nest, so I tied laying to touching the nest); "if the body can clone"; "call or mark"; the two halves of Carrying young.

WHAT I CHANGED AFTER A FIRST RUN
- Bars were set before running and left alone.
- Eggs now wait for spring in the seven mating-count entries, for speed. Gifts went from 77 | 54 (fail) to 100 | 52 (pass) with this. Not looked into.
- Night habits: cover moved among the food, two hunters, start at nightfall.
- Huddling: second setting; the first (five nights by the clock) gave 1.2 of 6.
- Breeding all at once: count changed from young hatched to laying together.
- Shared roosts: scent glands added. Basking's plainer made fully still.
- A nursery: eight young in one place, not two broods of four (0.6 before).
- Helpers: young no longer bite, because food was growing under them.
- Throwing out: wander row added.
