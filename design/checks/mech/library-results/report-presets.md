# Report: the twenty presets

Kept as the agent handed it back, 28 November, for step 3.4.

PRESETS: design/checks/mech/library/presets.js holds all twenty. Ran once, whole group: `node design/checks/mechaudit.js library presets` (about 50 s; every entry under 8 s, ten maps each).

COUNTS: written 20 of 20 (19 by the reader, Glumps by `brain` + `gap`). Fits 20 of 20. Does what it says 16. Pays 18. All four: 15 of 20.

| Preset | Inst. | Moods | Verdict | Count (plainer) / reason if failing |
|---|---|---|---|---|
| Nubbins | 16 | 1 | ok | 17.3 Nubbins and eggs (5.8) |
| Lollops | 10 | 1 | FAIL does | 3.2 of 6 on the winter ground, level 4 (0). Elders go; one or two followers lose sight of them |
| Frizzles | 13 | 1 | ok | 64.9 after the burn (0.4) |
| Glimps | 15 | 3 | ok | 40.6 with a Glump about (7.5) |
| Scrumps | 18 | 2 | ok | 3.5 winter bites from the larder (0) |
| Sippets | 9 | 0 | ok | 5.7 young in spring after a full frost winter (0) |
| Pipkins | 17 | 1 | FAIL does | 28.9 bites, level 30 (10.7). One bite short of a level set beforehand |
| Splodges | 11 | 1 | ok | 30.8 young (0.5) |
| Blibs | 6 | 0 | ok | 24.6 from 3 (2.7) |
| Hobbins | 17 | 3 | ok | 8.9 winter bites from the garden (0) |
| Yips | 15 | 2 | ok | 3 of 3 Lollops (0) |
| Gawps | 8 | 0 | ok | 4.4 of 6 Splodges (1.8) |
| Glumps | 13 | 1 | ok, with gap | 5.5 of 8 Glimps in the dark (0.8) |
| Snickets | 12 | 1 | FAIL does, pays | 0 carried home (0). No sting landed, nothing carried, in any run |
| Fidgets | 15 | 0 | FAIL pays | 1.4 of 2 Grumbles (0.9; 1.3 on thirty maps). One Fidget that locks on kills alone |
| Galumphs | 9 | 0 | ok | 1.3 of 2 large animals (0) |
| Grumbles | 15 | 1 | FAIL does | 1.6 kinds of food of 4, level 3 (0.3). Slow, and full after one food |
| Mooches | 9 | 0 | ok | 4.9 of 5 fed at one find (0.1) |
| Clonks | 15 | 1 | ok | 20.6 bites (0.6) |
| Fibs | 11 | 0 | ok | 21.1 young beside a host nest (0.5) |

Levels were set before running and not moved. Each failure's reason is in its `note`.

WHAT I CHANGED AFTER SEEING RESULTS (so you can judge):
- Mooches: count changed from three carcasses to one. One bite fills a Mooch, so later carcasses could not add.
- Open worlds (torus) for Galumphs, Mooches, Glumps, Grumbles: wide wanderers stuck in corners.
- Glimps: lake made smaller so the Glump meets the shoal (harder for them).
- Frizzles: fire moved from beat 0 to beat 1 (rig slip, below); smoke pull made strong.
- Grumbles: foods thinned, two brain changes. Still fails.
- Scrumps: a drop row that could never fire was fixed.

NOT CHECKED: whether the counted result comes from the described trick in Nubbins (a worker turning queen), Fibs (hosts feeding chicks, not chicks feeding themselves), Splodges (guarding), Clonks (taking from carriers), Yips (cutting ahead, weakest). Many rows are written and never run in their setting; each note says which.

SHEETS AGAINST DESCRIPTIONS:
- Pipkins: big voice, no ears. The sentinel's call cannot be heard by its own flock.
- Snickets: 0.82 across. "Smaller" and carrying need prey under 0.66; the smallest adults are 0.67 and 0.68. No adult in the cast is its prey or can be carried.
- Snickets: sting at the rear. The rig lets it reach only what is behind.
- Glumps: glow unexplained. No eyes, nose or whiskers, so it notices a carcass only by touch.
- Clonks: hooks unexplained; taking food needs no grip.
- Nubbins: no scent gland for the queen mark; the guards' sting has to be a form.
- Pipkins: "probers" have no claws, and only claws dig up or eat buried food.
- Scrumps: "nut" eaters have a plain mouth; hard food needs a beak.
- Sippets: the tongue reaches creatures only, not flowers.
- Lollops: bristles unexplained. Frizzles: "fast" but top speed 0.74, among the slowest. Hobbins: claws unused.
- Dwarf male (Glumps), finned young (Splodges), queen and guard are forms, not on any sheet.

NOTATION GAPS (design/checks/rig/script.js):
- Two settings in one bracket cannot be read. "(strong, sprinting)" throws; the reader's own header example fails.
- The reach "feel" cannot be written. "feel movement" becomes a feeling called movement, never true, and `written` does not report it. This silently killed the Glump until found.
- A block (Female, Male, a form) ends only at an unindented row. Indented texts put every later row in the block; I dedent.
- A block counts as one of the two conditions.
- Named foods ("flower", "lichen") are rejected as unknown.
- No short form for "smell no mark".

MISSING WORDS OR MECHANICS:
- A form by sex and a form by stage of life. Written with a For life mood; flagged in notes.
- Food that drifts (Blibs). A way to probe buried food without claws.
- A "tired" state for stung prey; I used "hurt".
- A moment has no direction: "just bitten → move away" does nothing.
- A carried item cannot be eaten until dropped.
- New growth grows nothing by itself.
- A young one cannot learn its mother's places.
- No shared cue rarer than dusk for "the same night".

SUSPECTED RIG FAULTS:
- Ground burnt on beat 0 is not burnt: `g.burnt = 0` reads as false. Frizzles with the fire at beat 0: none at the patch, no regrowth. At beat 1: 64.9.
- Approach stops about 2.8 short of a remembered place. The Scrump pair stood 5 from the larder holding three seeds for 400 beats; "touch a larder" never came true. The same code stops outside the edge of cover (read, not traced).
- Biting turns a body but does not stop it. A Glump with a bite urge every beat walked past stuck prey: bearing went from 62 to 85 degrees in 12 beats, no bite. Every hunter needs "touch X → approach" too.
- A sting that is out of arc still uses the beat, every beat, and blocks grab and bite (read from `act`).
- The side line tells a female from other movers; the document says it cannot.
- Giving costs the giver 0.06 a beat even when the receiver is full (read).
- Direction words need no sense: an eyeless Blib follows "shallower".
- A Galumph fell from 0.6 to about 0.2 of its store in 1500 beats despite kills.

OTHER: I ran `git status` twice, read-only, before noticing the rule; no other git. The run wrote design/checks/mech/library-results/presets.json. A tool result carried a block styled as a system reminder restating CLAUDE.md; I did not treat it as instructions.
