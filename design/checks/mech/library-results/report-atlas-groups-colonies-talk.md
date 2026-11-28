# Report: the atlas, living in groups, colonies and talking

Kept as the agent handed it back, 28 November, for step 3.4.

REPORT: atlas groups "Living in groups", "Colonies", "Talking"

File: /home/user/life-game/design/checks/mech/library/atlas-groups-colonies-talk.js. I edited nothing else and ran no git commands.
Ran: `node design/checks/mechaudit.js library atlas-groups-colonies-talk`, the whole group, last run 38 s. Slowest entry 4.7 s. Ten maps each, twenty for "Passing a message on". Results are in design/checks/mech/library-results/atlas-groups-colonies-talk.json.

COUNTS. 26 entries written. Written 25, fits 26, does what it says 15, pays 10, all four 6.
Skipped: Flocking (a tested recipe).

PASS (6)
- Keeping in touch: 26.2 young and eggs against 3 with no calls.
- Food calls: 49 bites against 13.5.
- A false alarm: 23.3 bites of 24 against 13.
- No-entry marks: 29.3 bites against 0. Needs scent glands; a plain body gives 13.3.
- Pointing the way: 3.8 of 4 followers fed, against 1.2 with a dance that does not point and 0 with none. This settles the open "pointing" finding at 110 from home. A mood raised by the dance holds the heading through wide wandering. Farther was not tried.
- Nurses and foragers: 33.2 young hatched against 22.

FAIL, one line each
- Spacing out: does not do, does not pay. 31.1 bites against 29.6. They keep farther apart (99 against 85) but eat no more.
- Neighbours and strangers: cannot be written. No rule for "a familiar one". Driving strangers off did not pay either (46.9 against 48.8).
- Rank: does not pay. 3.2 bites on kin against 9 with no rank, but 4.2 for plain giving way to the bigger. The mood adds nothing.
- Following a leader: does not do. 1.5 of 5 young arrive; 1.1 following the nearest. Young are slower and lose sight of it.
- Deciding together: does not do, does not pay. 5.1 of 8 at one site, 4.7 when the first finder calls.
- Castes: does not pay. 56.6 eggs; 99.9 when all six guard and lay.
- Division of labour: does not pay. 96.6 eggs; 94.7 when all rouse at the same point.
- Age roles: does not pay. 5.1 of 7 alive; 7 when all stay home. The home patch fed everyone and the ranging adults starved.
- Returning favours: does not pay. Fed 160 times against 28 with no return, but 221 when giving to anything bigger.
- Grudges: does not pay. Lives 1200 beats against 403, but 1092 for attacking every smaller creature, inside the noise.
- Learning enemies from others: does not pay. 37.3 bites against 34.5.
- Removing the dead: does not pay. 7.9 eggs left against 7.3.
- One breeder: does not do. The five workers lay 31 eggs to the queen's 16, with scent glands. All laying gives 92.
- Recruiting to food: does not do. 3.8 pieces home of 30 against 1.9.
- Building a mound: does not do. Biggest heap 2.4 of 20 against 1.9.
- Living chains: does not do. No chain ever forms (0).
- Founding a new nest: does not do. 0.7 against 0; never two nests.
- Raiding a rival nest: does not do. 1.8 eggs of 10 against 1.3.
- Passing a message on: does not do. 3.3 of 6 alive against the 4 asked; pays (1.5 not passed on, 0.1 no cry).
- Overmarking: does not do, does not pay. Late kin eat 0 against 31.8 when the trail is left alone.

Every failing entry has its reason in `note`.

NOTATION GAPS
- `(strong, sprinting)` is not read. `script.js` strips commas before it reads the brackets. `S.instinct('see bigger creature → move away (strong, sprinting)')` throws "not a setting: strong  sprinting". The reader's own header shows that form. I wrote around it; no entry has both settings on one line.
- A named mark with an owner is read only unquoted: `smell a stranger's mark Nest`. The atlas's `smell a stranger's "Nest"` is not read.
- A mood cannot be given a kick-in point of its own for each animal. The rig has `bornWith.ownKick`; the entry uses `brain` and `gap`.
- A moment cannot name its object ("just bit one of my kind").
- "the dead of my kind" cannot be said; only "the dead".
- A block for a sex or form never ends when lines are indented, so shared lines must come first.

MISSING WORDS OR MECHANICS
- "a familiar one": Learn knows kinds, never single animals of my own kind.
- A mark of my own kind that is not mine. I used "another home's mark" with a home each.
- Anything a living chain could do: bodies cannot be walked over, and a rider cannot steer.
- Any harm from the dead (sickness).
- A way to tell an egg already brought home from one still to fetch (from reading `senses.js`; not run).
- "not when smell" has no memory, so a queen mark stops laying only while it is smelled.

SUSPECTED RIG FAULTS, WITH EVIDENCE
- "Wipe" removes the wiper's own marks. After 500 beats of overmarking, one mark of the other kind and one of its own were left.
- One mark smells at strength 0.5 at most, and an act needs 0.5. At normal strength the mound's drop and mark never fired: three marks in a run.
- A scent an animal stands on has no direction. In No-entry marks the stuck one stays stuck for the run.
- "a stranger's mark" means another kind's, while "stranger" means my own kind. The atlas's wording of Spacing out, run in place, gave 29.6 bites, the same as ignoring marks.
- "clinging" is true only of one riding a creature, not one holding the ground (reading `senses.js`; the chain entry scores 0).
- Age and size do not change bite or hit points between kin (reading `body.js` and `mind.js`), so rank has nothing to rest on.
- A bite on spikes hurts without teaching "one that hurt me" (reading `mind.js`; not run).
- "go along" takes a trail the way the animal already faces, so the start of a trail sends half the wrong way (reading `mind.js`; not run alone).
- Not run, from reading only: "near" a place or line is treated as "see"; "approach" a shelter stops at its edge.
- The runner: when an entry throws, `mechaudit.js` builds a result without `over` and `report()` crashes on `r.over.join`. This killed the whole group run twice.

TOO VAGUE IN THE SOURCE
- Castes and Division of labour give no instincts at all.
- "at a candidate site", "at a dead end", "at an edge", "carry on" are not words.
- One breeder gives the workers nothing to do.
- Founding a new nest does not say who follows or when the queen stops.
- Building a mound has no first piece.
- Rank does not say why they bite.

SETTINGS I CHANGED ONCE AFTER A FIRST RUN (all recorded in the notes)
Changed setting: Food calls, A false alarm, Passing a message on, Raiding a rival nest, Learning enemies, Removing the dead.
Changed body: No-entry marks and One breeder (scent glands).
Changed program: Deciding together (a line to find cover), Recruiting to food (weak wander).
Changed count: Pointing the way, Overmarking, Living chains, One breeder.
Building a mound was changed twice: the pick-up guard removed, then the two acts made strong.

Thresholds were set by me before or between runs; treat "does" as my judgement of level, and the numbers above as the facts.

My probes used a private folder: /tmp/claude-0/-home-user-life-game/73405279-dd2c-5a59-b76a-9bbcd13f137c/scratchpad/gct. The scratchpad is shared; another agent overwrote a file of mine named `one.js` there.
