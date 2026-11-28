# Report: the societies

Kept as the agent handed it back, 28 November, for step 3.4.

REPORT: societies (design/social.md section 5), in design/checks/mech/library/societies.js

COUNTS. 35 entries, one for each row. Written 35, fits 35 (largest: 24 instincts, 5 moods), does what it says 30, pays 6. All four: 6.
Ran: `node design/checks/mechaudit.js library societies` twice, whole group, about 3 minutes; the second run is what library-results/societies.json holds (the audit wrote it, I did not edit it). Also single entries through a scratch runner. Not run: other groups, the five mechanics suites, git. Display ground and Hive that replaces its queen use 30 maps (about 12 s each); the rest use 10 and average about 5 s.

PASS (6): Pair for life, both parents tend (21.3 young against 13.7 and 17.4; only with plenty of food) · Display ground (48 eggs against 37 and 41, on 30 maps) · Sentinel group (781 beats against 749 and 750) · Herd led by its elders (41 bites against 0 and 12) · Hive that replaces its queen (9.5 against 5.6, on 30 maps) · Herder (12.1 against 5.3 and 7.5; leans on the gland, see faults).

FAIL, one line each (all are in each entry's `note`):
- Loner with a territory: 12 eggs against 36 and 32. Its own threats cost matings; no food is short in 3000 beats.
- Harem: 27 against 29 and 29. Driving males off frees no food worth counting.
- One female, many males: 8.2 against 13.5 for two plain pairs. A second layer beats two carers.
- Mass spawning: 13.8 against 14.8. Two egg-eaters take too little for swamping to matter.
- One brood and die: waiting eggs pay (8.9 against 0); the dying does not (11.3 if she lives). Her body has rotted by spring.
- Family with helpers: 14.9 against 22. Young feed themselves; a helper is a layer lost.
- Bachelor band: 828 beats against 847. No gain.
- Pack: 6.7 against 7.2 for three pairs. Helpers are layers lost.
- Loose bands: 59.8 bites against 61.2 each for itself. Joining adds nothing.
- School or flock: 575 against 577. Weak test: each sees the hunter for itself.
- Nesting colony: 12.9, 12.9, 12.8. Egg-eaters take few eggs anywhere.
- Shared nursery: 29 against 36 where every adult tends. Tending pays, born nurses do not.
- Shared larder: 6 alive against 6 without defending. Storing pays (4.7 without), defending does not.
- Hive with one queen: 16.1 against 22.2 for the same hive with no soldier. See below.
- Hive with several queens: 13.4 against 16.1 with one queen.
- Tasks by age: 49.8 against 126 for animals that only feed and lay.
- Soldiers on demand: 52.5 against 51.2 and 52.8. No difference.
- Colonies at war: 23.1 against 25.7. As social.md section 13 found.
- One colony across many nests: 25.7 against 23.1, inside the noise.
- Budding: 16.2 against 17.1. No gain.
- Swarming: 9.5 against 17.2; does not reach its level. The old home is long without a layer.
- Raiders: 29.1 against 29.8. Stolen eggs keep their own scent (missing rule).
- Nomad army: 5.1 bites against 11.6 hunting alone; does not reach its level. One bite kills the prey, so numbers buy nothing.
- Nest parasite: 3.5 young against 9.7 laying where she stands; does not reach its level. She seldom finds a nest.
- Tiny clinging mate: 14.3 eggs against 24.9 meeting by chance.
- Sex change: 0 eggs. The rig has no change of sex.
- Sneaks: 9.8 matings against 8, inside the noise. "Looks like a female" cannot be said.
- Follower of another species: 3.3 bites against 3.9; does not reach its level.
- Farmer: 19.2 against 18.6 without restraint. Guarding pays (0.6 without), restraint does not.

ONE BREEDER WITH HELPERS DOES PAY, once. A queen with five workers and no soldier gives 22.2 young and eggs against 13.5 for the same seven in plain pairs (ten maps, clear of the noise), on a lean feeding ground 60 from home with two egg-eaters. It is a plainer version inside "Hive with one queen", not an entry of its own. The queen form is brood 0.8, gut 0.2, fat 0.3; workers give to her and tend. With a soldier in place of one worker it falls to 16.1. Not tested against pairs that tend and guard.

COMMON CAUSE of 29 not paying. (1) Each female lays one clutch per 300 beats whatever she is fed, so another layer is always worth more than a helper. (2) Young feed themselves from hatching, so feeding them buys nothing. (3) The stock egg-eater and hunter take little, so guards, mobbing, alarms and swamping have little to save. (4) Food does not run short inside a test: a worn ground takes thousands of beats to fail. (5) One male is as good as another, so harems, choice and sneaks buy the species nothing.

GAPS IN THE NOTATION (script.js)
- Two settings in one bracket cannot be read. `(strong, sprinting)` throws "not a setting: strong  sprinting": line 21 strips commas before the bracket is parsed. The example in script.js's own header fails. 20 entries carry this `gap` and a brain made by a corrected reader in my file.
- No place for species settings, brood mix, forms' bodies. I write them as `#` lines that my file reads back.
- A block never ends in indented text, so shared lines must come first. A block for a form adds to the block for its sex and cannot replace it.
- `hear no "X"` reads as always true, silently; `smell no "X"` reads as no rule. The long forms work ("smell no my kind's mark X").
- A condition must be on the instinct's own line. A block's condition counts toward the cap of two.

MISSING WORDS OR MECHANICS (these entries pass "written", because every word has a rule; the rule they need is absent)
- A form does not carry a sex; nothing changes sex (Sex change).
- Brood mix draws sex and form separately (Tiny clinging mate, Sneaks).
- No joining: a stolen or tended egg keeps its mother's home scent. Nothing founds a home (Raiders, Budding, Swarming).
- Looking like another sex: appearance is deferred (Sneaks).
- One notice takes one kind: "family older than me", "a young one of my home", "a male bigger than me" cannot be said.
- High ground gives no farther sight (Sentinel).

SUSPECTED FAULTS IN THE RIG
- Gland: give() takes 0.03 from the giver and adds 0.12 to the taker each beat. Energy from nothing. Read in mind.js; Herder passes on it.
- A plain bite always wounds: a first writing of Loner killed 2 to 4 of 6, and of Harem 2 of 3 males. Only a display drives off without killing.
- Read in the code, not run: a moment gives a target and no direction, so "just bitten → move away" does nothing; a mother with no family set is not family to her own young; a given food item stays in the taker's carry after one bite; "lay" uses the beat even when nothing is laid.
- The stock pair lines ("see my kind → approach, only when fertile") lock two of one sex together: two of three maps gave no eggs and 4 meals in 1500 beats. I use lines that name the other sex.

TOO VAGUE IN THE SOURCE: "choose the best" (no male differs); "hunting roles by signal" (which roles); "camp, raid, move on"; "treat as my own"; "half the colony" and what the Count counts; the Follower row is two societies (I wrote the first half only).

SETTINGS OR PROGRAMS CHANGED AFTER A FIRST RUN: Loner (two writings, two richnesses of ground, fails all), Harem (second writing with a threat), Pair for life (plenty of food), Display ground (broader feeding grounds, then 30 maps), Mass spawning (layers start out of step), plain pairs made to seek the other sex. Each is said in its note. The larder, the elder's memory, and the first helpers' bonds are given by the settings.
