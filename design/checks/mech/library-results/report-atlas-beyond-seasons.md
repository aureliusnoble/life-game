# Report: the atlas, beyond nature and the seasons; ways of living through the year

Kept as the agent handed it back, 28 November, for step 3.4.

**Scope done.** File: `/home/user/life-game/design/checks/mech/library/atlas-beyond-seasons.js`. 35 entries: Beyond nature 7, Seasons/journeys/societies 21, life-cycles §7 7. No row skipped (none in scope was marked "Tested above").

**What I ran.** `node design/checks/mechaudit.js library atlas-beyond-seasons`, whole group, three times; the last run is what is in `library-results/atlas-beyond-seasons.json`. Whole group takes 94 s. By my scratch timer four entries are still over 5 s (brook 6 s, one-year colony 6 s, soldiers 7 s, slow and steady 6 s). I edited no other file and ran no git command. I did not run the other groups.

**Counts (35):** written 33, fits 35, does what it says 23, pays 19, all four 16.

**Pass (16):** A long journey with no landmark; Wintering low; Follow the seasons; A flock that follows the player; Trained individuals; Following the tide out; Breeding at the head of a brook; Breeding on the spring flood; Lighthouses; A colony that lasts one year; A queen replaced; Soldiers after an attack; Border wars; One-season boom; Two homes; Fast and many.

**Fail (19), count against plainer:**
| Behaviour | Verdict | Reason |
|---|---|---|
| Decoys | does not pay | 8.3 alive of 10 either way. The decoy is one more kill; it changes who dies, not how many |
| A population on one clock | does not pay | 887 beats lived against 1058 on own clocks. No swamping; with a hunter that hears, the call gives them away (516) |
| One sentinel at a time | does not do it, does not pay | 456 against 519. One-at-a-time works only with own kick-in points. The alarm says danger, not where |
| Toll gates | does not do it | 20 gifts against 19. "Move away" backs along the traveller's own line; nothing steps aside; travellers starve either way |
| A raid on a signal | does not do it | 4.4 eggs against 7.8. Count of calls is a wait, not a number of raiders |
| Hunting from downwind | level not reached | Pays (1.3 kills against 0.5) but under the 2 set beforehand |
| A queen's mark | does not pay | 11 against 13 when all lay. Holding workers back gains nothing (same as "one breeder with helpers") |
| Raiders | does not do it | 0. Stolen eggs keep the home of their layer |
| Joining a friend's fight | cannot be written | "see my Ally one fighting" has no rule; aim "facing" is the actor's own |
| Telling where food is | level not reached | Pays (8.8 bites against 1.9) but under the 15 set beforehand |
| A garden | does not pay | Sowing pays (15.4 against 0). Tending and guarding add nothing over sowing (12.1) |
| A larder that ripens | does not do it | 10.3 bites stored against 21.2 untended. Tending costs fetching time |
| A parasite | does not do it | 823 beats against 819. A bite on a living host feeds nothing |
| Throwing off a rider | does not pay | 600 against 600 with rolling alone. Cleaning only sets the rider down beside the host |
| A larder of living prey | cannot be written | No word for another creature being tired |
| Young that eat their host | does not pay | 4.6 young against 9.3 laid on the ground. Cause not traced |
| Sleep through it | does not pay | 4 of 4 alive with sleep alone and with fat alone |
| Stay and hoard | level not reached | Pays (5238 beats against 3562) but under the 7000 set beforehand |
| Slow and steady | does not do it | 0.8 young against 132 for small-and-many in the same steady place |

Three failures (downwind, telling, hoard) beat their plainer versions and miss only a level I guessed before running. I left the levels alone.

**Changes I made after a first run, for the record.** Journey: food as bands, not one patch. Flood: dry spell 1200 → 1800 beats. Trained: train beside the rocks, then a choice from half way. Tide, garden, border wars: count changed (bites eaten were limited by appetite, not by the behaviour). Larder: 1500 → 3000 beats. Hive entries: scarce food and shorter runs, for time.

**Gaps in the notation (script.js).**
1. Two settings in one bracket are not read: `(strong, sprinting)`, `(weak, habit)` throw "not a setting". The comma is turned into a space before the bracket is read. The reader's own header example fails. Used `brain` for Trained individuals.
2. "Born with, each with its own kick-in point" cannot be written. Used `brain` for One sentinel at a time.
3. No way to write species settings, the brood mix and its rules, or a body. I carry them as `# Species: …` and `# Body: …` lines, read by `setOf()` in my file, so that plainer versions can differ in them.
4. `smell "X"` means my kind's mark only. `a stranger's "Nest"`, `another home's "Nest"`, `smell no "Queen"` are not read; the long form `smell another home's mark Nest` is.
5. A display name of two words after "showing" is not read.
6. A form or sex block never closes in indented text; shared rows must come first.
7. An unknown feeling ("only in autumn", "showing Watch", "the tide is falling") is read as never true, with no error, and `written` does not catch it.

**Words or mechanics missing.** Another creature's tiredness. "My [mood] one" with a state. "The one it is facing" for the noticed creature (rule 8). Stored food; food that ripens richer. A narrow gap; stepping aside. An egg of another home. "No" with a direction ("see no upstream" reads as "see upstream"). Go along a direction (does nothing). A clinging bite that feeds. Scent of the home where an egg hatches. A sting built to tire. A young form by stage (needs brood mix plus a For life mood). Any link between flood or tide and food (settings supply it).

**Suspected rig faults, with evidence.**
- Comma bug above: error text "not a setting: weak  habit".
- `dig` uses the beat even when nothing can be dug: with `lay` listed after `dig`, founders never laid (spring counts were negative until the rows were swapped).
- Count of calls counts onsets of "a call can be heard" (mind.js `feel`): two callers out of step give no count.
- Habit reward goes to every habit instinct whose notice held in the last 25 beats, not the one acted on; two habits in sight of each other cannot be trained apart.
- Upstream/downstream pull is not a unit arrow (senses.js returns the flow itself); in slack water it is barely felt.
- Food carried to a larder still counts toward its patch's cap (world.js tick), so the next fall is smaller. From the code; not measured.
- Sleep costs about a ninth of being awake; fat never matters to a sleeper (4 of 4 every way).
- Approach to a region stops 2.8 short of its edge. "See my keeper" needs no eyes and no range. Being caught by the tide costs 0.4 to 1 hp a tide: an ignorer eats 133 bites to 55 and dies about the twelfth tide.
- Tending makes the tender see only what is near, so one that tends whenever it can never fetches again (larder: 5.9 bites stored on three maps before I limited tending).
- The literal sentinel sketch: all five on watch on 439 of 1500 beats, exactly one on 163.

**Too vague in the source.** Follow the seasons (no mechanism named; I used two remembered places and gave last winter's ground by hand). A population on one clock (no purpose given). Decoys (what the others gain). A raid on a signal (who calls Muster, and when). Toll gates (move away from what). Stay and hoard ("hold a territory"). Slow and steady, Fast and many (what is counted). Lighthouses ("rare").
