# The behaviour library: a verdict for each

Made by `node design/checks/mech/verdicts.js` from the results kept in this folder. Do not edit by hand. The four tests and what they mean are in `design/mechanics.md`, section 3. A verdict names the first test a behaviour fails.

| Source | Behaviours | Pass | Cannot be written | Do not fit | Do not do it | Do not pay | Gaps in the notation |
|---|---|---|---|---|---|---|---|
| Tested recipes (`neural-blocks.md`, section 11) | 5 | 3 | 0 | 0 | 1 | 1 | 0 |
| Tested recipes, the last three (`neural-blocks.md`, section 11) | 3 | 0 | 0 | 0 | 2 | 1 | 0 |
| Atlas: finding the way, feeding, staying alive (`neural-blocks.md`, section 12) | 25 | 10 | 0 | 0 | 11 | 4 | 1 |
| Atlas: day and year, breeding, raising young (`neural-blocks.md`, section 12) | 15 | 2 | 0 | 0 | 9 | 4 | 0 |
| Atlas: living in groups, colonies, talking (`neural-blocks.md`, section 12) | 13 | 5 | 1 | 0 | 6 | 1 | 1 |
| Atlas: beyond nature; seasons, journeys and societies; ways through the year (`neural-blocks.md`, section 12; `life-cycles.md`, section 7) | 14 | 9 | 0 | 0 | 3 | 2 | 2 |
| Societies (`social.md`, section 5) | 7 | 1 | 0 | 0 | 0 | 6 | 4 |
| The twenty presets (`presets.md`, section 3) | 6 | 4 | 0 | 0 | 2 | 0 | 0 |
| **All** | **88** | **34** | 1 | 0 | 34 | 19 | 8 |

## Tested recipes (`neural-blocks.md`, section 11)

3 of 5 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Torn between food and fear | **Does not do it** | 4 and 0 | 2.6 bites eaten in 1500 beats | 6.1 no fear; 0 always moves away |  |
| Remembering a place | Passes | 5 and 1 | 10.8 bites eaten in 2000 beats | 4.1 no memory |  |
| Pack hunt on big prey | **Does not pay** | 8 and 2 | 5.2 hunters still alive when the prey is dead, of 8 (none if it never is) | 7.7 attack on sight; 0.1 brave, but no call |  |
| Flocking | Passes | 4 and 0 | 400 beats on which all eight are within 45 of their middle, of the last 400 | 0 wandering only; 87.9 gathering, but each going its own way |  |
| Flashing in time | Passes | 2 and 1 | 89.7 beats on which all four are lit together, of the last 300 | 26.9 no hurrying |  |

## Tested recipes, the last three (`neural-blocks.md`, section 11)

0 of 3 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Choosy courtship | **Does not pay** | 10 and 1 | 93 matings in a hundred that go to males that display | 44.9 a female that accepts any male at once; 79 one charmed by any displaying male in sight; 85.7 one charmed only by a displaying male close by | COURTNOTE |
| Nesting ground | **Does not do it** | 8 and 1 | 2.5 females of twelve that lay in the busiest of six patches | 1 no scent rows | NESTNOTE |
| Choosing a target | **Does not do it** | 4 and 1 | 1.6 prey caught of 16 in 1000 beats | 3.3 approach the nearest; 1.1 approach a lone one; 1.6 lock on to one and approach it; 4.1 head off the nearest | HUNTNOTE |

## Atlas: finding the way, feeding, staying alive (`neural-blocks.md`, section 12)

10 of 25 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Following a gradient | Passes | 2 and 0 | 1000 beats lived of 1000, on a hill where the frost kills | 825 wandering only |  |
| Gathering where it is comfortable | **Does not do it** | 3 and 0 | 4.4 of eight, how many are on the warm ground after 1500 beats | 1.8 wandering only; 2.9 moves when cold, does not stop when warm |  |
| Searching where food was | **Does not pay** | 5 and 1 | 50 bites eaten in 2000 beats | 42.7 ranging wide always; 36.5 turning tightly always |  |
| Avoiding where it was hurt | **Does not do it** | 5 and 1 | 1458 beats lived of 2500 | 983 no memory; 983 flinching, but no memory |  |
| Following an edge | Passes | 4 and 0 | 27 bites eaten in 1200 beats, of 27 along the shore | 10.2 wandering only; 15.3 staying near the water, not going along it | The atlas writes "see edge". The vocabulary has five lines and no word for an edge of any kind; this is written with "the water's edge". |
| Following a trail | Passes | 4 and 0 | 14.5 bites eaten in 560 beats | 0 no row for the trail; 0 going to the scent, not along it |  |
| Patrolling a border | **Does not do it** | 3 and 0 | 0 full circuits made round its own ground in 1500 beats | 0 marking and wandering | Fails. The vocabulary has "my mark" and "a trail of marks" but no word for the edge of a marked ground, and the rig has no rule for one. The rig reads any notice by smell with "mark" in it as "any mark", so this line is wrongly counted as written; what runs is "smell any mark → go along", and an animal that goes along the line of marks it is itself laying walks straight on and never comes round. |
| Migration | Passes | 5 and 0 | 5.9 of eight, how many are alive, off the cold ground and within 45 of the flock's middle after 900 beats | 0 flocking, with no row for the cold; 1.3 each going to the warmth alone |  |
| Leaving home | Passes | 5 and 1 | 6 of six hatched together, how many are alive after 4000 beats | 5.7 never told to leave |  |
| Breeding where it hatched | Passes | 8 and 1 | 16 young alive after 2200 beats | 2.4 breeding wherever it happens to be |  |
| Searching where it lost something | **Does not pay** | 6 and 1 | 2.9 kills of 4 in 700 beats | 3.2 wandering on when it loses sight | A Place mood remembers where the creature itself stood when the mood was raised, not where the thing was last seen. So "my Seeking place" is the hunter's own position, behind the prey. |
| Grazing | **Does not do it** | 3 and 0 | 2.2 of four on one patch, how many are alive after 6000 beats | 0.4 not going to food it sees; 2.1 eating whether hungry or not |  |
| Scavenging | Passes | 5 and 0 | 13.5 bites eaten in 1200 beats | 0 grazing only; 0 biting meat only when it walks into it |  |
| Pursuit | Passes | 3 and 0 | 2 kills of 5 in 700 beats | 0 biting only what it walks into; 0.9 going after it at a walk | Gap in the notation: The reader takes one setting in a bracket. "(strong, sprinting)", which the document writes, stops it |
| Stalking | **Does not do it** | 6 and 0 | 0 kills of 4 in 900 beats | 0 running straight at it; 0 creeping straight in, from any side |  |
| Ambush | **Does not do it** | 5 and 0 | 0 kills of 5 in 900 beats | 1.8 running at whatever it sees; 0 lying in cover, with no rush |  |
| Joining a feast | **Does not pay** | 4 and 0 | 59.7 bites eaten by all six in 800 beats | 57.5 no row for others feeding |  |
| Stealing | Passes | 6 and 0 | 8.5 bites eaten in 600 beats | 0 finding its own food | A creature cannot eat what it is carrying: it has to drop it first. The atlas row stops at "grab". |
| Hoarding | **Does not do it** | 8 and 1 | 5555 beats lived of 8000 | 3366 eating when hungry, storing nothing; 3842 eating its fill, storing nothing | The setting gives its home a larder. Without one, food put down at home is still "food to carry", and the animal picks the same piece up and puts it down for ever. |
| Defending a kill | **Does not pay** | 5 and 0 | 12 bites it eats of a carcass of 12, in 400 beats | 12 no defence; 12 biting, with no display; 12 the display, with no bite |  |
| Food trails | **Does not do it** | 9 and 1 | 7.7 pieces in the larder at home after 2500 beats, brought by five | 3.6 no trail | The setting gives the home a larder, as for Hoarding. |
| Passing food along | **Does not do it** | 7 and 0 | 2.4 of four that keep together, how many are alive after 5000 beats | 2.7 each eating what it finds, when hungry | The atlas writes "my kind not carrying". The vocabulary has no way to say that one noticed creature is not doing a thing; "not when touch my kind carrying" is the nearest, and is about any of them in reach. |
| Feeding in a current | **Does not do it** | 2 and 0 | 0 small animals swallowed of the twelve that are swept past, in 620 beats | 0 holding still, facing any way; 0 going after what it sees | Nothing drifts in the rig but creatures: food lying in a current stays where it is. This is run with small animals that are swept down the stream. "Upstream" has to be written with "see", though it is felt. |
| Fattening before winter | **Does not do it** | 4 and 0 | 1492 beats lived of the 3500 after the food has gone | 1492 eating only when hungry; 2221 eating whenever it sees food |  |
| Keeping another species | Passes | 4 and 0 | 4000 beats lived of 4000, with nothing it can eat itself | 1875 staying near, never tending; 1836 no rows for the other kind | The other half of this is the kept animal's own row, "just tended → give". "Stay near" alone stops short of touching, so a row to go right up to them is added. |

## Atlas: day and year, breeding, raising young (`neural-blocks.md`, section 12)

2 of 15 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Night habits | **Does not do it** | 5 and 0 | 991 beats lived of 1200 (three nights and days), mean of four | 1007 feeding at any hour; 1013 resting by day where it stands, with no cover | Fails as written, for a reason in the rig: "see cover → approach" stops about 2.4 short of the edge of the cover (approach stops on arrival, and arrival is measured to the edge of a place). The animal is under cover on a fifth of the beats of the day and stands outside it the rest. With one more row, "see darker → approach (strong), only when light", it is under cover and resting on 97 beats in 100 of the day and lives 1170 beats, against 1007 and 1013 for the two plainer versions. Also: under cover by day a creature feels dark (the light there is 0.35), so "only when dark" does not mean night; "rest" had to be tied to "a little light" for the same reason |
| Shared roosts | **Does not do it** | 7 and 1 | 3.3 the most resting within 20 of one of them at noon on the fourth day, of six | 2.3 each resting where the day finds it | The atlas says "resting → mark". There is no feeling for "I am resting", so resting and marking hang on one mood, Sleepy, which light raises slowly: that gives each animal about sixty beats after daybreak to walk to the scent before it lies down. Each keeps to a roost from day to day, and roosts within smell of each other merge, but six scattered over wide ground are still in two or three roosts on the sixth day (3.3 together, against 2.7 with no marks). Without scent glands a mark reaches 40 and the result is weaker (2.6 against 2.3 on the fourth day) |
| Winter sleep | **Does not do it** | 5 and 0 | 2272 beats lived of 4000 in a winter of hard frost with nothing to eat, mean of four | 1662 no sleep; 4000 resting when cold, wherever it stands | Fails as written for the same reason as Night habits: "see cover → approach" stops short of the edge, so it is never covered and never rests (2272 beats). With "see darker → approach (strong), only when cold" added it goes in, rests and lives the 4000 beats. But so does the plainer animal that rests in the open: resting heals by day more than the frost takes by night (0.004 a beat against 0.006 on fewer beats), and cover saves it no food. So cover adds nothing this count can show; resting is what pays (4000 against 1662) |
| Basking | **Does not pay** | 3 and 0 | 1623 beats lived of 2500 on a frosty day that does not end, with nothing to eat | 1630 holding still when cold, in the shade or out of it; 1247 no thought for the cold | It does come out and sit in the sun, but the sun is worth nothing the rig reads. Out of the shade a body is 0.09 warmer by day; the lines that matter (below -0.4 food is used faster, below -0.6 it is slow, below -0.85 it is hurt) do not fall between sun and shade for a plain body in frost (-0.50 against -0.59) or in an ordinary winter (-0.10 against -0.19, when it is not cold at all). "Brighter" is also felt only within 8 of the edge of shade. What it gains over wandering is the holding still |
| Huddling | Passes | 3 and 0 | 5.5 alive after 900 beats of a frosty night, of six | 0 each on its own; 0.2 holding still when cold, apart | A narrow setting. On a dark night a plain eye sees 7, so they have to begin the night within a few steps of each other, already cold from a frosty day. Run instead over five frosty nights and days by the clock, from scattered within 60, it fails (1.2 of six alive, against 0): by day the huddle warms them until they no longer feel cold and they wander apart, and at night they cannot see each other to gather again. "Hold still" scales with how cold it is: at the coldest it stops all movement, so one that is alone and freezing cannot walk to the others |
| Breeding all at once | **Does not do it** | 6 and 1 | 2.7 the most that lay within the same 40 beats, of six, between beats 2400 and 3000 | 2.7 each in its own time; 2.5 laying whenever it can | Fails: the rhythms do not come together. Hurrying as the atlas and the Flashing recipe write it ("see my kind showing → hurry, not when Ready") gives the same push to the one behind before it comes on and to the one ahead after it goes off, so a gap is not closed. Six animals standing within 20 of each other with eyes on stalks, rhythm 120: their rhythms are 0.42 together at 500 beats (1 is all together), 0.61 at 2000 and 0.45 at 3000. With the rhythms apart, laying is no more bunched than chance. Run with one egg-eater about, as many young hatch one way as another (79, 74 and 87 of about 115 eggs): an egg-eater in the rig is never full, so there is nothing for a glut of eggs to swamp |
| Finding mates | **Does not do it** | 9 and 0 | 2.7 matings in 1200 beats, two females and two males scattered over wide country | 1 no call | Written with the call. The atlas also offers a mark ("call or mark; hear or smell it"); that version was not run |
| Gifts | **Does not do it** | 11 and 1 | 77.3 matings that go to a male that brought food, in a hundred (none if there are no matings) | 54.3 she takes any male |  |
| Contests | **Does not do it** | 10 and 0 | 71.5 matings that go to the bigger males, in a hundred (none if there are no matings) | 82.8 no contest | The atlas says "see bigger male" and "see smaller male". A notice takes one kind of thing, so "bigger" and "male" cannot both be said: written with "bigger than me" and "smaller than me" in the male's block, which also take in females and young. Here that is harmless, because the females are no bigger than the small males. Grown males of one species are all one size in the rig, so the bigger males are a second form of the species (size 1.3). The display itself does nothing: it is the smaller male's own rule that moves it away |
| Gathering to display | **Does not do it** | 10 and 0 | 0.3 matings in 1500 beats, four males and three females scattered over wide country | 4.6 no gathering: each male shows where he is, and goes to any female he sees |  |
| Hanging about a displayer | **Does not pay** | 6 and 0 | 2.7 matings the two that do not display get in 1500 beats | 2.5 not hanging about | The program is the page of the male that does not display. The displaying male and the females are of the same kind, with pages of their own, given in the setting |
| Guarding a mate | **Does not do it** | 13 and 1 | 51.1 of her matings after the first, those with her first mate, in a hundred (none if she mates fewer than three times) | 61.9 no guarding; 52.1 staying by her, with no threat |  |
| Pair bonds | Passes | 8 and 1 | 12.9 clutches two pairs lay in 2400 beats, in wide country | 6.8 no bond |  |
| Breeding alone | **Does not pay** | 4 and 0 | 120 more of them after 1500 beats, from one founder | 0 waiting for a mate; 421 laying whether it is alone or not | The atlas says "if the body can clone". Nothing on the species sheet is that. The nearest thing is the species setting "Way of breeding: alone", and under it nobody ever mates, so there is no mate to do without: "only when alone" then only holds laying back when its own young are in sight. What the row is for, a species that mates when it can and lays unfathered eggs when it cannot, is not a setting the rig has (the brood mix speaks of "unfathered eggs", but under "in pairs" an unmated female cannot lay). Run under "alone" |
| A last effort | **Does not pay** | 5 and 0 | 53.2 eggs laid in 1500 beats by three old ones and three in their prime, in poor country | 56.1 careful at every age; 60.8 laying whenever it can at every age | The atlas says "even when hungry". In the rig a creature is fertile only with more than half its store, and hungry only with less than half, so it is never both; written with "a little hungry" (less than three quarters), which leaves a band where the rule can act |

## Atlas: living in groups, colonies, talking (`neural-blocks.md`, section 12)

5 of 13 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Spacing out | **Does not do it** | 5 and 0 | 31.1 bites eaten by all six in 1500 beats | 29.6 marks, and takes no notice of them; 29.6 the atlas's own words, "a stranger's mark" | The atlas writes "smell a stranger's mark". In the rig a stranger's mark is one left by another kind, so among its own kind that line never fires: it is kept here as a plainer version, and does the same as taking no notice. It is written with "another home's mark", each animal having a home of its own. The vocabulary has no word for a mark of my own kind that is not mine. They do keep farther apart (99 from the nearest of their kind against 85, over the last 500 beats) but eat no more for it, with or without "only when hungry": wanderers drawn to food they can see spread over it anyway. The level asked is a fifth more than the 30 bites they eat without. |
| Neighbours and strangers | **Cannot be written** | 8 and 2 | 46.9 bites it eats at home in 1000 beats | 48.8 no defence of its home | Not written: no rule for "see a familiar one" The rig has no rule for "a familiar one". Learn fills in kinds of animal (one that hurt me, one that fed me), never single animals of my own kind, and nothing makes one familiar. Who is a stranger is fixed at hatching: neither family nor of my home. So the line for the familiar one is dead, and a neighbour from the next home is bitten like any stranger, however often they have met. The count shows only the half the rig can do: driving strangers off the food at home. |
| Rank | **Does not pay** | 6 and 1 | 3.2 bites that land on one of their own kind in 1500 beats | 9 nobody gives way; 4.2 gives way to the bigger, whatever has happened | Gap in the notation: A moment cannot say what it happened to: "just bit one of my kind" has to be written "just bit". The level asked is half of the 9 bites that land when nobody gives way. Giving way to the bigger does that by itself; the mood adds nothing that shows. In the rig size decides nothing in a fight between two of a kind: a half-grown one bites as hard and has as many hit points as an adult, so having won says nothing about winning again. All six live in every version; what changes is how often they bite each other. |
| Following a leader | **Does not do it** | 8 and 2 | 1.5 of the five young, how many have fed after 900 beats | 0 no leader; 1.1 follows whichever of its kind is nearest |  |
| Deciding together | **Does not do it** | 5 and 1 | 0 the most under any one patch of cover after 1500 beats, of 8 | 0 each stops where it finds cover, and nobody calls; 3.9 the first to find cover calls |  |
| Castes | **Does not do it** | 6 and 1 | 88 young hatched in 1500 beats | 101 no guards: all of them lay; 141 no castes: every one guards and lays |  |
| Keeping in touch | Passes | 8 and 0 | 26.2 young and eggs after 1200 beats | 3 no calls |  |
| Food calls | Passes | 5 and 0 | 49 bites eaten in 600 beats by the five that were far off | 13.5 no call |  |
| A false alarm | Passes | 4 and 0 | 23.3 bites it gets of a carcass of twenty-four | 13 no call |  |
| No-entry marks | Passes | 5 and 0 | 29.3 bites eaten by all four in 1200 beats | 0 no marks | The level asked is half of the 43 bites the same four eat when there is nothing in the crevice. The body has scent glands. With a plain body they eat 13.3: a plain mark reaches 40 and food is smelled from 45, so the others dither at the edge of the scent. The one that sticks does not get free by its own mark: a scent it is standing on points nowhere. |
| Pointing the way | Passes | 14 and 4 | 3.8 of the four that had never been there, how many have fed after 900 beats | 1.2 a dance that does not point; 0 no dance |  |
| Passing a message on | **Does not do it** | 10 and 3 | 3.3 alive after 900 beats, of 6 | 1.5 a cry that is not passed on; 0.1 no cry |  |
| Overmarking | **Does not do it** | 7 and 0 | 0 bites eaten at the end of the trail by the two of its kind that come later | 31.8 follows the trail and leaves it as it is; 0 rubs the trail out and leaves none of its own |  |

## Atlas: beyond nature; seasons, journeys and societies; ways through the year (`neural-blocks.md`, section 12; `life-cycles.md`, section 7)

9 of 14 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| A long journey with no landmark | Passes | 5 and 0 | 12.8 bites the four eat in the spring | 0 no journey; 0.3 south in autumn, and no way back |  |
| Wintering low | Passes | 5 and 0 | 10.1 bites the four eat in the spring | 1.7 stays high; 1.6 comes down, and stays down |  |
| Follow the seasons | Passes | 7 and 2 | 17.3 bites the four eat in the spring | 0 no memory of either ground; 0 remembers the winter ground and not the summer one | The source says only "move between biomes as food comes and goes". It is written here with two remembered places. The setting gives each animal the memory of where it wintered last year; the summer ground it learns for itself in the 300 beats of summer the test begins with. A first-year animal has no winter ground to go to: that would need a leader to follow, which is another behaviour. |
| A flock that follows the player | Passes | 5 and 1 | 93.6 bites the six eat in 1500 beats | 0.9 never tamed | In the rig the keeper is noticed from any distance and without eyes, so "raised only when young by see my keeper" tames every young one alive while a keeper is out, wherever it is. |
| Trained individuals | Passes | 5 and 0 | 96.1 bites eaten in the 800 beats after training | 8.2 the same instincts, not marked as habits | Gap in the notation: Two settings in one pair of brackets, such as (weak, habit) or (strong, sprinting), are not read: the reader turns the comma into a space before it reads the brackets. An instinct can be given one setting and no more. |
| Following the tide out | Passes | 6 and 0 | 3 alive after sixteen tides, of 3 | 0.3 takes no notice of the tide | "See deeper → go along" does nothing in the rig: go along follows an edge, a bank, a wall or a trail of marks, and a direction is none of these. The source says it should follow the tide line. The sight of the food is what takes them out. Being caught by the tide kills slowly: one that takes no notice of it eats more than twice as fast while it lives (133 bites against 55 in twelve tides, for three) and is dead by about the twelfth tide. Counted in bites over twelve tides the behaviour loses; counted in lives it wins. |
| Breeding at the head of a brook | Passes | 9 and 0 | 19 young alive after 1500 beats | 13.3 lays where she is | The source writes "on shallows, no upstream → lay". The rig reads "see no upstream" as "see upstream": "no" is not applied to a direction. It is written here as "not when in a current", which the vocabulary has. The pull of "upstream" is as strong as the current is fast (the rig does not make it a unit arrow), so in slack water it is barely felt. |
| Breeding on the spring flood | Passes | 8 and 1 | 2.7 young alive 1200 beats after the flood | 0.4 lays as soon as she is gravid | The rig has no link between a flood and food, so the setting supplies it: nothing grows until the water rises, and then there is plenty. The species lays once, with everything; with repeated laying a female that has waited 1800 beats without food has nothing left to make eggs from. The moment lasts four beats, so Ready has to be raised quickly; raised at the ordinary rate it never comes on. |
| Decoys | **Does not pay** | 8 and 2 | 8.3 alive after 600 beats, of 10 | 8.3 no decoys: all run |  |
| Lighthouses | Passes | 9 and 1 | 16.1 pieces of food in the larder after 2400 beats | 1.7 no beacons: they look for home by eye |  |
| A population on one clock | **Does not pay** | 6 and 1 | 887 beats lived, of 1500 | 1058 each on its own clock |  |
| One sentinel at a time | **Does not do it** | 12 and 2 | 456 beats lived, of 600 | 519 no sentinel: each looks out for itself | Gap in the notation: A mood cannot be written as "each with its own kick-in point", the second option of Born with. The reader takes "Born with" and a share and nothing more. |
| Toll gates | **Does not do it** | 4 and 1 | 20.2 times it is fed in six days | 18.6 sits in the gap and never steps aside | The source says "in a narrow gap → hold still". The vocabulary has no word for a narrow gap; "a crossing" is used. Paid has to be raised quickly: the moment of being fed is short, and at the ordinary rate the mood never comes on. The travellers are part of the setting: they give to whatever is bigger and stops them. A keeper that never steps aside is given more at first and then nothing, because the travellers starve on the wrong side of it. |
| A raid on a signal | **Does not do it** | 10 and 1 | 4.4 eggs the six eat in 1200 beats | 7.8 each goes in as it finds the nest | The source writes "a stranger's \"Nest\"". The reader takes smell "X" as my own kind's mark only, so whose mark it is has to be written out: smell a stranger's mark Nest. A Count of calls heard counts the times a call begins to be heard. One caller gives a count every three beats; two callers out of step are heard without a break and give none. So the count is a wait, not a number of raiders. |

## Societies (`social.md`, section 5)

1 of 7 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Loner with a territory | **Does not pay** | 15 and 1 | 12.3 eggs laid in 3000 beats by six loners | 35.8 no territory, each for itself; 32.1 a home range with no marks and no chasing | Gap in the notation: two settings in one bracket, as in "(strong, sprinting)": the reader strips the comma before it reads the bracket It does what it says and loses by it: 12 eggs against 36 and 32. On grounds of the ordinary richness it is 32 against 60 and 61. The threat and the marks keep the six apart, but nothing they keep is short on this time scale: a ground that two feed on is worn down by the end and nobody has yet gone hungry, and the loners lose more matings to their own threats than they gain in food. A first writing, in which the owner bit what it chased, killed two to four of the six. social.md section 13 found the same in another stand-in: spacing out did not protect the food. |
| Pair for life, both parents tend | Passes | 15 and 1 | 21.3 young alive after 900 beats, from two pairs | 13.7 lay and leave; 17.4 the mother alone tends | Gap in the notation: two settings in one bracket, as in "(strong, sprinting)": the reader strips the comma before it reads the bracket |
| Harem | **Does not pay** | 16 and 2 | 27.4 eggs laid in 1500 beats by four females | 29.3 the males all stay with the females and do not fight; 28.9 they meet only to mate | Gap in the notation: two settings in one bracket, as in "(strong, sprinting)": the reader strips the comma before it reads the bracket |
| Display ground | **Does not pay** | 12 and 0 | 20.7 eggs laid in 2000 beats by four females | 14.8 they meet by chance; 14.1 each male calls from wherever he is |  |
| One female, many males | **Does not pay** | 14 and 1 | 8.2 young alive after 900 beats | 5.7 the males do not tend; 13.5 as many females as males, in plain pairs | Gap in the notation: two settings in one bracket, as in "(strong, sprinting)": the reader strips the comma before it reads the bracket |
| Mass spawning | **Does not pay** | 11 and 1 | 13.8 young alive after 1000 beats, from six spawners | 14.8 each lays when she is ready; 11.3 each lays on a rhythm of her own |  |
| One brood and die | **Does not pay** | 7 and 0 | 8.9 young alive 600 beats into spring | 0 she lives and lays again, and the eggs hatch at once; 11.3 the eggs wait for spring, and she lives to lay again |  |

## The twenty presets (`presets.md`, section 3)

4 of 6 pass.

| Behaviour | Verdict | Instincts and moods | Its count | The plainer versions | Notes |
|---|---|---|---|---|---|
| Glimps | Passes | 15 and 3 | 39.6 Glimps, young and eggs after three days, from 6, with a Glump in the lake | 13.7 only eating what it touches, wandering and breeding | What pays here is keeping still: the Glump has no eyes and feels only what moves. Spawning together at dusk is there to be seen and is not shown to pay by itself; nothing in this lake eats eggs. "The same night" is every dusk on which any of them is ready, since the rig has no rarer cue they could share. |
| Blibs | Passes | 6 and 0 | 24.6 Blibs after 1500 beats, from 3 | 2.7 only eating what it touches, wandering and splitting | The rig has no food that drifts, so "drift-feeder" is played as feeling for food on the bed of the shallows. Its slime is the body's and is the same in the plainer version; nothing here tries to cling to it. Without eyes it cannot notice water as a place, so it keeps to the shallows by the direction words, which the rig gives to any body. |
| Gawps | Passes | 8 and 0 | 4.4 Splodges caught by two Gawps in 1500 beats, of 6 | 1.8 only biting what it touches and wandering | Camouflage on reed works on the ground the rig calls thicket, so the reed bed is thicket. The prey are Splodges that run from any bigger animal they see. |
| Glumps | **Does not do it** | 13 and 1 | 0.7 Glimps killed in 1500 beats in the dark, of 8, by a female with her male | 0.8 only biting what it touches, wandering and breeding | The rig has no form that goes with a sex. The founding male is put in the dwarf form by the setting, in both versions; a son is written to turn dwarf by a For life mood that every male raises, which is the nearest thing the rig has. The side line here tells a female from anything else that moves, which the vocabulary document says it cannot. The sheet gives Glumps a glow that the description does not explain, and no row uses it. With no eyes, nose or whiskers a Glump cannot notice the body of what it has killed except by touching it. |
| Galumphs | Passes | 9 and 0 | 1.3 large animals killed in 1500 beats, of a Lollop and a Clonk, with four Nubbins about | 0 only biting what it touches and wandering | "Very few" and "slow to breed" are settings of the species and of the world and are not counted here: one Galumph hunts alone. Its mating rows are written and do not run. |
| Mooches | **Does not do it** | 9 and 0 | 4.9 Mooches that fed at each of three dead animals, added up, of 15 | 0.1 only eating what it touches and wandering |  |

