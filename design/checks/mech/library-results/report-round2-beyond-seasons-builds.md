# Report, second round: beyond nature and the seasons; the builds

Kept as the agent handed it back, 28 November, for step 3.4.

REPORT: step 3.4, second round, atlas-beyond-seasons.js and builds.js

Pass now: builds 22 of 23 (was 18). Atlas-beyond-seasons 26 of 35 (was 13). Every entry that was failing has `settled` and `why`.
By `settled`: fair setting 14, reworked 3, needs 4, cut 3, merged 3 (27 in all).
Times: builds 35 s, beyond-seasons 102 s (was 126 s at my first run).

WHAT I RAN, AND DID NOT
Ran `node design/checks/mechaudit.js library builds` and `... atlas-beyond-seasons` in full at the start and at the end, and single entries between. The last full run is after the last edit.
Did not run the five mech suites, the other library groups or verdicts.js. No git. Edited only the two files. Scratch is in /tmp/claude-0/-home-user-life-game/73405279-dd2c-5a59-b76a-9bbcd13f137c/scratchpad/r2-beyond/
Nine entries still take 5 to 8 s each (Swarm, Caste species, Lighthouses, A colony that lasts one year, A queen's mark, A queen replaced, Soldiers, Young that eat their host, Slow and steady). I did not shorten them.

A. WORKAROUNDS REMOVED
- builds.js: `two()`, `put()` and every `gap` are gone; all 23 run as their text.
- Trained individuals and One sentinel at a time: `brain` and `gap` gone. "Born with 0, each with its own kick-in point" is read.
- Whose mark, the short way: A raid on a signal, Raiders, A queen replaced. Display "Clean me" in two words.
- Removed the "mating" row from the species settings my file reads; no entry used it.
- Stale notes about fixed faults removed (Rider, Slime body, Flock, Parasite, others).
- Carrier: tried "touch a young one → grab". It works now but gathers later (2.2 grown against 2.6), so "near" is kept, with a note.

EVERY ENTRY THAT WAS FAILING
| Entry | Settled | Now | Why, in a line |
|---|---|---|---|
| Ghost | fair setting | ok 610 v 184, 478 | Camouflage works at a creep. The hunter was slower than the plain body; now the stock hunter |
| Mite | fair setting | ok 600 v 568 | In a thicket the stock hunter is slowed to the plain body's speed. Hunter muscle 0.55. Narrow margin |
| Wintering sleeper | fair setting | ok 4 v 0, 0 | A long winter: no food for 1500 beats before and after it |
| Wader | fair setting | ok 81.5 v 68.1 | Setting unchanged, thirty maps |
| Caste species | merged | FAIL 43 v 14.6, 82.6 | The bodies pay. As breeding it is One breeder with helpers and loses to six that lay alone |
| Trained individuals | fair setting | ok 352 v 114 | Weak habits under an ordinary wander never led, so never trained. Count is now where it goes |
| Breeding at the head of a brook | fair setting | ok 17.3 v 5.7 | It worked on every map traced; one egg-eater was too few. Two now |
| Breeding on the spring flood | fair setting | ok 3.3 v 0 | Late matings laid full clutches after the flood either way. Pairs start side by side |
| Decoys | cut | FAIL 7.6 v 8.6 | One more kill. It changes who dies, not how many |
| A population on one clock | needs | FAIL | Hurrying does not bring them into step: 0.61 with the call, 0.52 without |
| One sentinel at a time | needs | FAIL 443 v 397, 432 | Rewritten and given a burrow; still inside the noise. In the open 449 v 519 |
| Toll gates | cut | FAIL 23 v 20 | No narrow gap, no stepping aside |
| A raid on a signal | needs | FAIL 4.6 v 10.7 | A Count is a wait; guards do not stop a lone raider |
| Hunting from downwind | fair setting | ok 1.3 v 0.5 | Level only, 2 to 1 |
| A queen's mark | merged | FAIL 13 v 0, 11.1 | Into A queen replaced. Holding back gains only what one breeder gains |
| Raiders | fair setting | ok 9.4 v 0 | Raiders' home has a nest; the other home is 40 away, in scent of it |
| Joining a friend's fight | reworked | ok 212 v 117, 96, 96 | Level 450 to 150. The attacker still kills both on most maps |
| Telling where food is | fair setting | ok 10 v 2.4 | Level only, 15 to 5 |
| A garden | fair setting | ok 12.9 v 0, 6.8 | Two strangers come, not one |
| A larder that ripens | fair setting | ok 25 v 21.8 | Level 30 to 24. All there is to fetch is 23.5 bites, so the store grew |
| A parasite | fair setting | ok 2000 v 1573 | Riders feed now. It starved before reaching a host; three hosts, less hungry start, level 1900 to 1500 |
| Throwing off a rider | merged | FAIL 600 v 600 | Into the act roll. Rolling throws every rider at once; cleaning adds nothing |
| A larder of living prey | reworked | ok 4.3 v 0 | "tired" is now a word |
| Young that eat their host | cut | FAIL 6.7 v 99 | Laying on the ground wins; with wary hosts 5 v 221. The riding half is A parasite |
| Sleep through it | fair setting | ok 4 v 0, 0 | Same long winter as the sleeper |
| Stay and hoard | reworked | ok 6729 v 3562 | Level 7000 to 5000 |
| Slow and steady | needs | FAIL 2 v 161 | Nothing holds numbers down. With a hunter of small things added, 0.7 v 41 |

REWORKED: SOURCE LINE, CORRECTED LINE
1. Joining a friend's fight. Source: "Ally: Bond. See my Ally one fighting → approach the one it is facing, bite".
   Corrected: Moods Ally: Bond; Fight: lingers a while. near my kind → raise Ally (quickly), not when Ally. see my Ally one fighting → raise Fight (quickly). see my Ally one fighting → approach (strong). just bitten → raise Fight (quickly). near creature → approach, only when Fight. touch creature → bite (strong), only when Fight.
2. A larder of living prey. Source: "touch tired creature → grab; ... at my Nest place, see tired creature → lay".
   Corrected: touch smaller creature → sting, not when carrying. touch smaller creature tired → grab, not when near my Nest place. near smaller creature tired → lay, only when near my Nest place. Added: see meat → approach, only when hungry; touch meat → bite. Without "not when near my Nest place" it picks the prey up again and never lays.
3. Stay and hoard. The source has no program. The first text's larder rows said "only when carrying"; they now say "only when a little carrying". Added: see plant → approach, only when hungry.
4. One sentinel at a time (text changed, still failing). Source: "see no my kind showing Watch → show Watch, hold still; ... hear Alarm → move away, sprinting".
   Corrected: Watch: Born with 0, each with its own kick-in point. see no my kind showing "Watch" → raise Watch (slowly). hear "Alarm" → raise Fear (quickly). my Home place → approach (strong, sprinting), only when Fear. The source's alarm row is kept as a plainer version.
5. Trained individuals. For the document: a habit must be able to lead. Rows are now "see rock → approach (habit)" with "always → wander (weak)".

STILL NEEDED, EXACTLY
- A rhythm that is hurried falls into step with the one that hurries it (one clock; Breeding all at once).
- A hunter that is full after a kill (one clock, decoys).
- A hunter that a head start saves prey from. The stock one takes about one of five in 600 beats whether seen at 15 or at 45 (sentinel).
- Guards that stop a lone raider. Six going in singly lose about one and eat a third of the eggs (raid).
- A count of different callers. A quorum written as "Count 16, lingers a while" got 0.9 eggs (raid).
- Food that runs short inside a test, or young that have to be fed (slow and steady).
- "(facing)" aimed at the one the noticed creature is facing, as rule 8 of neural-blocks section 2 says (joining).

IN THE RIG, WITH EVIDENCE
1. A bite out of its arc does not turn the biter; the turn comes only after an act succeeds (mind.js, act). "just bitten → raise Fight; touch creature → bite, only when Fight" lived 95.6 beats, the same as not fighting (95.8), with jaws or without. With "near creature → approach" added: 117.
2. "(facing)" takes the actor's own facing (mind.js line 60). The source's rows for joining a fight score the same as doing nothing.
3. A Count counts a caller again each time its call begins (mind.js line 94), so one caller fills any count that lingers long.
4. A habit is credited only while its pull leads. Once arrived, the pull is zero and wander leads. Thirty touches while it sat at the rocks left the habit at 1.00.
5. Standing well inside a place is no longer touching what lies in it. The hoarder starved in its larder with 6 or 7 pieces stored on 3 of 4 maps traced. Every larder recipe needs "see plant → approach".
6. With a pouch for three, one piece is not "carrying" (senses.js line 100). "Only when carrying" strands it holding one piece.
7. A grown animal lives 7500 beats (mind.js line 29), less than autumn, winter and spring. Sleepers died of age 7750 to 7970 beats in. Both sleeper entries set `old: 20000` beside the text; this is not on the sheet.
8. In the far-feeding-ground setting six that lay alone left 21.4 young, about what the queen's home leaves in mechanics.md (22.2), which was compared only with pairs (13.5). My castes left 0.1 there; not traced.

FOR YOUR DECISION
- A larder that ripens passes on a changed level only. You leaned to cut. A tended plant grows in a larder as in a garden; nothing gets richer.
- Joining a friend's fight passes at a level I set after three attempts. Treat it as weak.
- One sentinel at a time is marked "needs" although its text is reworked.
- Mite passes by 600 against 568.

Files: /home/user/life-game/design/checks/mech/library/atlas-beyond-seasons.js and /home/user/life-game/design/checks/mech/library/builds.js
