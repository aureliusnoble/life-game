# Report: the atlas, finding the way, feeding and staying alive

Kept as the agent handed it back, 28 November, for step 3.4.

REPORT: atlas groups "Finding the way", "Feeding", "Staying alive"

File: /home/user/life-game/design/checks/mech/library/atlas-way-feed-alive.js (only file I edited; the run command also wrote design/checks/mech/library-results/atlas-way-feed-alive.json). No git commands run.
Ran: `node design/checks/mechaudit.js library atlas-way-feed-alive`, whole group, final state, 39 s. Slowest entries: Breeding where it hatched (~5 s), Food trails (~4.6 s).

COUNTS: 44 entries. Written 44 (one of them wrongly, see fault 2). Fits 44. Does what it says 26. Pays 16. All four: 13.
Skipped (5): Returning to a food patch, Cutting off, Fixing on one prey, Pack hunt on big prey, Raiding when starving. Stalking is marked "Tested in section 14", not "Tested above", so I wrote it.

PASS (13): Following a gradient; Following an edge; Following a trail; Migration (5.9 of 8); Leaving home (6 against 5.7, thin); Breeding where it hatched; Grazing; Scavenging; Pursuit (needs `brain` + `gap`); Stealing; Hoarding; Defending a kill; Keeping another species.

FAIL (31). D = does not do what it says, P = does not pay. Each reason is also in the entry's `note`.
Finding the way
- Gathering where it is comfortable (D): 4.4 of 8 on warm ground vs 1.8 wandering; mark was 5. "Cold" and "warm" are far apart, most ground is neither; hold still on a feeling only half-stops.
- Searching where food was (P): 50 bites vs 43 ranging wide, inside noise on 40 maps. Beats always-tight (37).
- Avoiding where it was hurt (DP): dies at first meeting on 4 of 10 maps. See fault 3.
- Patrolling a border (DP): 0 circuits. No word or rule for "the edge of my own marks". See fault 2.
- Searching where it lost something (P): 2.9 kills vs 3.2 wandering on. Place = where the hunter stood, not where prey was last seen.
Feeding
- Stalking (DP): 0 kills, and 0 for both plainer hunters. Not traced. A walk is felt from 30, creeping starts at 15; creep (0.32) is slower than the prey's amble (0.34).
- Ambush (DP): 0 kills vs 1.8 for plain pursuit. "Hold still" damps the rush too.
- Joining a feast (P): 107 bites vs 104.
- Food trails (D): pays (7.7 pieces vs 3.6) but misses the mark of 12 I set beforehand.
- Passing food along (DP): 2.4 of 4 alive vs 2.7. Food left lying is shared anyway. No setting built where some cannot reach food.
- Feeding in a current (P): swallows 11 of 12, but simply chasing gets 12.
- Fattening before winter (P): beats hungry-only (2134 vs 1690), loses to always eating (2486).
Staying alive
- Fleeing (DP): 380 of 600, same as walking away. Stops running once the hunter is in its blind rear (known finding).
- Staying wary (DP): 449 vs 439. Not traced.
- Freezing or hiding (P): 366 vs 259 doing nothing, but not beyond noise vs running (303).
- Flight distance (DP): 8 bites vs 13.8 running at first sight. "Face" stops all movement, feeding too.
- Reading intent (P): 11.9 vs 13.8 running from every big animal.
- Getting used to it (DP): 9.4 vs 12.4. With "lingers a long time" the mood never came on (it runs out of sight first); with "until calmed" it comes on and it eats less. Not traced.
- Alarm calls (P): 591 vs 580 of 600; setting leaves little room.
- Different alarms (DP): 437 vs 475 (all run) and 374 (all freeze). Not traced.
- Graded alarm (P): 586 vs 589. No rule makes a stronger call louder.
- Mobbing (DP) 2.9 of 6; Standing ground in numbers (DP) 2.6 of 6; vs 3.1 always running, 3.4 always attacking. Not traced.
- Hiding in the herd (DP): 392 vs 440 each for itself.
- Sentinels (P): 501 vs 468, inside noise. Keeping heads up in shifts (P): 464 vs 485.
- Bluff (P): beats no bluff (486 vs 276); loses to puffing at any big animal (511). Puffing costs nothing.
- Playing dead (D): 366 vs 317; a moment lasts 4 beats, then it gets up.
- Leading danger away (DP): 0.8 young of 6, same as doing nothing. Rows stop 15 steps from the eggs.
- Fighting when cornered (DP): 398 = 398 never fighting; the bite row never fired. Not traced.
- A wave of panic (P): 138 bites vs 300 without catching; 126 with no Spent. See fault 9.

NOTATION GAPS
1. Two settings in one bracket. `(strong, sprinting)` throws "not a setting: strong  sprinting". script.js replaces commas with spaces before it splits the bracket on commas. Its own header shows that form. Pursuit needed `brain`.
2. A direction that is felt must be written "see upstream"; "feel upstream" is read as a feeling (by reading script.js, not run).
3. "Feel X and Y → act" has to be one notice plus a condition. Fine, but "feel outnumbering → approach" and "feel stuck → bite" as the atlas writes them do nothing: a feeling gives no direction and no target. I wrote them from a sight or touch with the feeling as condition.

MISSING WORDS OR MECHANICS
- "the edge of my own marks" (Patrolling). "edge" of any kind (atlas writes "see edge"; I used "the water's edge").
- "my egg" (only "egg" = another kind's, "an egg to carry" = any).
- "my kind not carrying": no way to say a noticed creature is not doing something.
- Louder calls from stronger instincts (Graded alarm).
- Food drifting in a current: only creatures are swept.
- A creature cannot eat what it carries; it must drop it first.
- Food dropped at home is still "food to carry" unless the home has a larder, so Hoarding and Food trails loop for ever without one. Both settings give the home a larder.

SUSPECTED RIG FAULTS, WITH EVIDENCE
1. Bracket parsing, above. Evidence: probe of S.brainOf.
2. Any "smell ..." notice containing "mark" is read as "any mark". "smell the edge of my own marks" passes "written" (senses.js mark regex falls through).
3. A Place is reset to the creature's own position on every beat its mood is raised. Trace, Avoiding, seed 22: place 0.0 to 0.36 from the animal while bitten; it went from 5.2 to 2.6 from the biter and died at beat ~100.
4. A moment gives a target but no direction. "just bitten → move away" matched no row on all ten maps (983 = 983).
5. Frost in daylight on flat ground is never "cold": felt is exactly -0.5 and heat only approaches it. Fattening's first setting: cold row never fired (1492 = 1492).
6. "Hold still" and "face" stop everything, including the creature's own rush or flight (Ambush, Flight distance, Sentinels).
7. One against one is neither outnumbering nor outnumbered (by reading senses.js).
8. Strength of a call does not change its reach (mind.js call()).
9. Catching raises a mood regardless of "not when" on the raising row (mind.js feel()).
10. "written" does not flag an unknown lower-case feeling (by reading library.js; not run).

TOO VAGUE IN THE SOURCE
- Different alarms: no rows; I chose two hunters and two calls.
- Freezing or hiding: two behaviours in one row; I wrote freezing.
- Hoarding: does not say how it picks up or where it eats. Keeping another species: "it feeds me" is the other species' row. Passing food along: not clear what it is for. Graded alarm: no listener row.

SETTINGS CHANGED AFTER A FIRST RUN (each for a stated flaw, noted in the entry): Gathering, Searching where food was, Avoiding, Migration, Grazing, Joining a feast, Defending a kill, Feeding in a current, Fattening, Hoarding (my program lacked a row to walk to stored meat), Getting used to it (linger). Migration's mark lowered from 6 to 5 of 8 after seeing 5.9; treat that pass as soft.
NOT RUN: any variant named "not run" in a note; the Ambush fix; "just lost sight of it → approach".
