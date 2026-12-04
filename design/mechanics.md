# The mechanics pass

Record of the pass set out in `design/plan.md` section 3: does every part matter, and can what the design promises be programmed. It runs on the rig (`design/checks/rig.js`), a stand-in for the simulation, and sets no costs and tunes no numbers. A part passes when there is one setting in which it is the right choice.

Status on 4 December 2026: **the pass is done.** Bodies: 73 of 73 tests pass, covering all 41 choices. Brains: every one of the 351 words has been through its tests and passes. Behaviours: all 216 that the documents promise have been written out and run; 153 pass, and each of the other 63 is settled as merged, cut or waiting for a named rule. What it changed is in section 3, and has been carried into `design/body.md` section 17, `design/neural-blocks.md` section 21, `design/social.md` and `design/presets.md`. Nothing here is balanced.

**What is kept, and how to run it again** (step 3.5).

| Kept | Where | Run again with |
|---|---|---|
| A verdict for each choice about a body | Section 1 here | `node design/checks/mechaudit.js body`, then `node design/checks/mech/record.js` |
| A verdict for each word a brain is written in | Section 2 here | `mechaudit.js words`, `acts`, `moods`, `species`, then `record.js` |
| Every promised behaviour, written in the notation, with its setting and the plainer versions it has to beat | `design/checks/mech/library/`, one file for each source | `mechaudit.js library [group or name]` |
| A verdict for each behaviour, and how each failure was settled | `design/checks/mech/library-results/verdicts.md` | `node design/checks/mech/verdicts.js` |
| The reports of the agents that wrote and settled them | `design/checks/mech/library-results/report-*.md` | |

A change to a rule in the rig can move tests in every suite and in the library, so all of them are run before one is committed.

## 1. Bodies: every choice on the species sheet that means something

Run with `node design/checks/mechaudit.js body`. The tests are in `design/checks/mech/body.js`. Each test runs one design three ways on ten or more maps: with the part, without it, and with its nearest neighbour in its place. It counts something a player watching could count.

| Question | Passes when |
|---|---|
| It changes something | With and without differ on at least one map |
| It is worth choosing somewhere | With it does better than without, by more than twice the map-to-map error of the difference |
| It is not another part under a second name | With it differs from its nearest neighbour by the same margin, in the same setting or in a second one named in the table |
| Its effect can be seen | The count is one a watcher could make, and the last column says what they would see |

**Result: 73 of 73 tests pass, covering all 41 choices.** Where a choice has options that do different things, each option has its own test.

| Choice | Setting | With it against without | Told from its neighbour | What a watcher sees |
|---|---|---|---|---|
| Plan: no front | A hunter comes from any side at an animal that stands its ground, with shell on its sides only | 77 against 42 beats lived of 400 | false eyes: 42 in the same setting | Every bite on the body with no front lands on shell; the one with a front is bitten on its bare face or back |
| Length: long | A hunter of middling speed in open country | 571 against 533 beats lived of 600 | a narrow body: 2562 against 1624 beats lived of 4000 | The long body keeps ahead; the short one is run down |
| Width: wide | No food at all | 2247 against 1624 beats lived of 4000 | fat: 527 against 421 beats lived of 600 | The wide body, with more room inside, starves later |
| Taper: heavy at the front | A hunter works at an animal in a shell that stands its ground | 71 against 86 beats a shelled animal lasts, of 400 | muscle: 1.3 against 2.8 kills of jinking prey, of 5 | With its weight behind its jaws it breaks in sooner |
| Taper: heavy at the rear | A hunter of middling speed in open country | 600 against 567 beats lived of 600 | a long body: 2151 against 2562 beats lived of 4000 | Slow to get going, then it draws away |
| Size: small | Plenty of food and no enemies | 50.8 against 13.7 young and eggs after 900 beats | brood: 27.4 in the same setting | The small species is on its second generation while the large one is still growing up |
| Size: large | A hunter that takes what is smaller than itself | 600 against 458 beats lived of 600 | spikes on the back: 441 in the same setting | The hunter passes the large one by |
| Gut | Only coarse, bulky food | 22.7 against 0 bites eaten in 500 beats | fat: 0 in the same setting | The one with a big gut grazes; the other walks over the same food and starves |
| Fat | A feast and then nothing | 5000 against 2464 beats lived of 5000 | gut: 2470 in the same setting | The fat one is still walking long after the lean one has died |
| Muscle | A hunter and five prey in open country, for a short while | 0.9 against 0 kills of 5 in 250 beats | lungs: 0 in the same setting | The muscled hunter closes the gap and kills in fewer bites |
| Lungs | A hunter no faster than its prey, which does not give up | 894 against 745 beats lived of 900 | muscle: 514 in the same setting | Both sprint; the one with small lungs is the first to slow to a walk, and that is when it is caught |
| Brood | Plenty of food and no enemies | 52.3 against 2.7 young and eggs after 900 beats | fat: 0 in the same setting | Bigger clutches |
| Skin on its front: shell | A hunter comes at its front | 57 against 27 beats lived of 400 | shell on another side: 27 in the same setting | Bite after bite lands on shell and does little |
| Skin on its front: spikes | A hunter that backs off when hurt comes at its front | 373 against 27 beats lived of 400 | bristles there: 32 in the same setting | The hunter bites once, flinches and leaves it alone |
| Skin on its front: bristles | Two small riders with suckers come at its front to cling on and feed | 0 against 37 bites its riders get in 400 beats | shell there: 37 in the same setting | Suckers find nothing flat to hold on bristle; on bare skin or shell they stick and feed |
| Skin on its front: slime | Two small riders with hooks come at its front to cling on and feed | 0 against 37 bites its riders get in 400 beats | bristles there: 37 in the same setting | They slide off and cannot get a hold; on bristle they hook on and feed as they ride |
| Skin on its sides: shell | A hunter comes at its sides | 57 against 27 beats lived of 400 | shell on another side: 27 in the same setting | Bite after bite lands on shell and does little |
| Skin on its sides: spikes | A hunter that backs off when hurt comes at its sides | 373 against 27 beats lived of 400 | bristles there: 32 in the same setting | The hunter bites once, flinches and leaves it alone |
| Skin on its sides: bristles | Two small riders with suckers come at its sides to cling on and feed | 0 against 37 bites its riders get in 400 beats | shell there: 37 in the same setting | Suckers find nothing flat to hold on bristle; on bare skin or shell they stick and feed |
| Skin on its sides: slime | Two small riders with hooks come at its sides to cling on and feed | 0 against 37 bites its riders get in 400 beats | bristles there: 37 in the same setting | They slide off and cannot get a hold; on bristle they hook on and feed as they ride |
| Skin on its back: shell | A hunter comes at its back | 57 against 27 beats lived of 400 | shell on another side: 27 in the same setting | Bite after bite lands on shell and does little |
| Skin on its back: spikes | A hunter that backs off when hurt comes at its back | 373 against 27 beats lived of 400 | bristles there: 32 in the same setting | The hunter bites once, flinches and leaves it alone |
| Skin on its back: bristles | Two small riders with suckers come at its back to cling on and feed | 0 against 37 bites its riders get in 400 beats | shell there: 37 in the same setting | Suckers find nothing flat to hold on bristle; on bare skin or shell they stick and feed |
| Skin on its back: slime | Two small riders with hooks come at its back to cling on and feed | 0 against 37 bites its riders get in 400 beats | bristles there: 37 in the same setting | They slide off and cannot get a hold; on bristle they hook on and feed as they ride |
| Skin on its back: bristles, for warmth | A night of hard frost that does not end, with food about | 3000 against 562 beats lived of 3000 | fat: 562 in the same setting | The bristled one keeps feeding; the bare one slows, stops and dies of cold |
| Camouflage: grass | A hunter that hunts by eye, on open grass, and prey that freezes when it sees it | 634 against 223 beats lived of 700 | the wrong camouflage: 223 in the same setting | The hunter walks past the one that matches the ground and finds the others |
| Camouflage: reed | A hunter that hunts by eye, on thicket, and prey that freezes when it sees it | 687 against 430 beats lived of 700 | the wrong camouflage: 430 in the same setting | The hunter walks past the one that matches the ground and finds the others |
| Camouflage: sand | A hunter that hunts by eye, on sand, and prey that freezes when it sees it | 665 against 249 beats lived of 700 | the wrong camouflage: 249 in the same setting | The hunter walks past the one that matches the ground and finds the others |
| Camouflage: rock | A hunter that hunts by eye, on rock, and prey that freezes when it sees it | 634 against 223 beats lived of 700 | the wrong camouflage: 223 in the same setting | The hunter walks past the one that matches the ground and finds the others |
| Camouflage: mud | A hunter that hunts by eye, on mud, and prey that freezes when it sees it | 676 against 294 beats lived of 700 | the wrong camouflage: 294 in the same setting | The hunter walks past the one that matches the ground and finds the others |
| Camouflage: litter | A hunter that hunts by eye, on scrub, and prey that freezes when it sees it | 634 against 223 beats lived of 700 | the wrong camouflage: 223 in the same setting | The hunter walks past the one that matches the ground and finds the others |
| False eyes | A stalker that only goes for what is facing away from it | 700 against 649 beats lived of 700 | no front: 558 against 339 beats lived of 600 | The stalker comes up behind, meets two eyes, and turns away |
| A tail that sheds | A hunter with locking jaws | 475 against 410 beats lived of 500 | ink: 427 in the same setting | It is seized, drops its tail, and the hunter is left holding the tail |
| Ink | A hunter a little faster than its prey | 480 against 425 beats lived of 600 | a tail that sheds: 425 in the same setting | A cloud goes up between them, the hunter loses sight of it and casts about |
| Eyes: facing forward | A hunter, and six prey that graze with their heads down and do not look up | 1.8 against 0.1 kills of 6 in 700 beats | eyes on the sides: 1.1 in the same setting | It picks out prey from twice as far off and goes straight for it |
| Eyes: on the sides | A hunter comes from behind and to one side | 538 against 163 beats lived of 600 | eyes facing forward: 166 in the same setting | It sees the hunter without turning its head, and is gone |
| Eyes: on stalks | A hunter comes from straight behind, where eyes on the sides of a head cannot see | 600 against 479 beats lived of 600 | false eyes: 479 in the same setting | It sees all round, and runs while the hunter is still far off |
| Eye size: large | A hunter of middling speed in open country | 600 against 551 beats lived of 600 | eyes facing forward: 396 in the same setting | It sees the hunter sooner and has a longer start |
| Nose | A dark night, with food scattered about | 22.7 against 5.7 bites eaten in 500 beats | large eyes: 6 in the same setting | It walks straight to food it cannot see |
| Touch | A dark night, with food thick on the ground | 34.2 against 20.3 bites eaten in 500 beats | a nose: 55 in the same setting | It feels its way from one piece to the next |
| Ears | A hunter comes up from behind. A big animal of another kind, which it passes on the way, calls when it sees one | 589 against 536 beats lived of 600 | a side line: 536 in the same setting | The ones with ears run at the call, long before they could see anything; the others never look round |
| Side line | A dark night, and a hunter that finds warm bodies | 600 against 392 beats lived of 600 | ears: 392 in the same setting | It feels the rush coming through the dark and bolts |
| Heat pits | A dark night | 3.2 against 0.7 kills of 5 in 600 beats | a nose: 1.3 against 0 kills of 5 that feel it coming | It turns toward warm bodies it cannot see and runs them down |
| Echo | A dark night | 4.6 against 0.7 kills of 5 in 600 beats | heat pits: 0.6 against 3.2 kills of 5 that have ears | It calls, and for a moment knows where everything near it is |
| Compass | The only food is far to the north, out of sight and out of smell | 33.2 against 0 bites eaten in 1500 beats | large eyes: 0 in the same setting | It sets off north across empty ground and arrives; the other wanders where it is |
| Moves on: legs | A hunter on bare rock | 558 against 367 beats lived of 600 | paddles: 442 in the same setting | Legs grip the rock and it keeps its lead |
| Moves on: stilts | A hunter in the shallows | 600 against 476 beats lived of 600 | webbed feet: 534 in the same setting | It wades at a run while the hunter flounders |
| Moves on: webbed feet | A hunter on sand | 600 against 516 beats lived of 600 | stilts: 544 in the same setting | It runs on top of the sand and the hunter sinks in |
| Moves on: fins | A hunter that swims, in deep water | 600 against 123 beats lived of 600 | paddles: 478 in the same setting | It swims away from it; anything with legs out here tires and goes under |
| Moves on: paddles | Half the food is out in a pond and half is on the land round it | 30 against 9 bites eaten in 700 beats | fins: 27 in the same setting | It feeds in the water, walks out and feeds on land; legs tire and go under in the pond, and fins are stranded on the bank |
| Moves on: a skirt of cilia | A dark night, and a hunter that feels for movement | 587 against 420 beats lived of 600 | one broad foot: 431 in the same setting | It glides past without a sound and the hunter never turns |
| Moves on: one broad foot | Food on the bed of a fast stream | 28.8 against 3.3 bites eaten in 500 beats | a skirt of cilia: 3.6 in the same setting | It holds to the bed and feeds while the current carries the others off |
| Moves on: body waves | A hunter that swims, in deep water | 600 against 123 beats lived of 600 | fins: 20.6 against 7.2 bites eaten in a thicket | It swims well enough to keep ahead for a long while |
| Tail fin | A fast hunter with fins, in deep water | 509 against 448 beats lived of 600 | wings: 448 in the same setting | A flick of the tail and it shoots clear |
| Wings | A fast hunter in open country | 540 against 458 beats lived of 600 | a tail fin: 458 in the same setting | It takes off in a skimming burst and leaves the hunter behind |
| Mouth: jaws | A slow hunter among fast prey that bolt at the first bite, so that every meeting is one bite | 5.4 against 1.5 kills of 6 in 800 beats | a tongue: 4.7 in the same setting | Two meetings and the prey is dead; a plain mouth needs four and rarely gets them |
| Mouth: locking jaws | Fast prey that bolts at the first bite | 3.9 against 0.8 kills of 5 in 600 beats | jaws: 2.4 in the same setting | It is carried off hanging on, still biting, where plain jaws are left behind after one bite |
| Mouth: tongue | A slow hunter, and prey that keeps just out of its reach | 4.6 against 0.1 kills of 5 in 600 beats | jaws: 0.3 in the same setting | The tongue flicks out across the gap |
| Mouth: beak | Only hard-shelled food | 20.2 against 0 bites eaten in 500 beats | jaws: 0 in the same setting | It cracks them; the others turn them over and give up |
| Sting: rear | A hunter of middling speed runs it down from behind | 539 against 425 beats lived of 600 | a club tail: 421 in the same setting | It is caught, stings, and the hunter can only crawl after it |
| Sting: front | Fast prey that bolts at the first touch | 3.7 against 2.4 kills of 5 in 600 beats | locking jaws: 3.3 against 1.4 kills of 5 slimy prey | One sting and the prey can only crawl; it is caught again at a walk |
| Horns | Two animals of a size at one small pile of food; the rival is in a shell and cannot be bitten away | 9 against 3.4 bites eaten of about 12 | a beak: 222 against 41 beats a shelled animal lasts, of 400 | The horned one shoves its rival off the pile, tips it on its back, and eats |
| Digging claws | All the food is buried | 33.6 against 22.7 bites eaten in 500 beats | muscle: 23.9 in the same setting | It smells food, digs and eats; the other scrabbles and mostly goes without |
| Club tail | A hunter that backs off when hurt runs it down from behind | 600 against 425 beats lived of 600 | a sting at the rear: 425 in the same setting | The club swings back, the hunter is knocked away and thinks better of it |
| Grip: suckers | A small animal that feeds on a host in a shell, which runs when bitten | 47 against 0 bites it gets in 500 beats | hooks: 0 in the same setting | It takes hold, is carried along, and feeds as it rides |
| Grip: hooks | A small animal that feeds on a host covered in bristles, which runs when bitten | 38 against 0 bites it gets in 500 beats | suckers: 0 in the same setting | It takes hold, is carried along, and feeds as it rides |
| Grip: arms | Food lying about, and a larder to fill | 8 against 4 pieces in the larder after 600 beats | a pouch: 11.4 in the same setting | It carries two at a time |
| Pouch | Food lying about, and a larder to fill | 11.4 against 4 pieces in the larder after 600 beats | arms: 8 in the same setting | It fills its pouch before it turns for home |
| Gland that gives | Six newborn that cannot feed themselves, one parent, and the food a walk away | 3.3 against 2.1 young alive after 3000 beats, of 6 | a pouch: 2.1 in the same setting | It feeds, comes back and gives them all it has, quickly and with nothing lost; without the gland half of each meal is lost in the passing and they starve one by one |
| Voice: loud | A hunter comes up behind its kin, who are a long way off. It sees the hunter and calls | 591 against 553 beats its kin live, of 600 | scent glands: 553 in the same setting | They hear it from far off and run |
| Scent glands | One of its kind walks to distant food, marking as it goes. Another comes to the start of the trail much later | 35.8 against 0 bites eaten by one that follows the trail later | a loud voice: 0 in the same setting | The trail is still there to follow, long after the marker has gone |
| Glow | A night that does not end | 21.1 against 4.7 young and eggs after 900 beats | large eyes: 6.6 in the same setting | They find each other by their lights and breed; the dark ones pass within a few steps and never meet |
| Crest | A hunter that takes what is smaller than itself | 546 against 299 beats lived of 600 | false eyes: 299 in the same setting | It stands, puffs up to half as big again, and the hunter thinks better of it |

### What the tests found, and what was changed

None of these was visible until a part was tested alone. Each change is to the stand-in's rules, and each has to be carried into `design/body.md` and the real simulation.

| Finding | What was done |
|---|---|
| **Taper only ever cost.** A heavy front turned slowly, a heavy rear started slowly, and a body with neither was best at both | Each end now gains something: a heavy front puts weight behind the bite, a heavy rear runs faster. The sheet's wording says so |
| **The brood organ did nothing.** Clutches were limited by food, never by the organ | A large brood organ makes each egg from less food as well as laying more at a time |
| **Length and narrowness are one thing for speed.** It is the ratio of length to width that counts | Kept, and said plainly. They differ in what the body holds: a long body has more inside it than a narrow one |
| **A body with no front was too slow for that to matter** when it fled | Its test is standing its ground: with skin on its sides only, every bite lands on that skin |
| **Bristles did almost nothing to a bite** | A mouthful of bristle makes the biter slow to bite again. Their other uses stand: warmth, and suckers cannot hold them |
| **Slime on one side did not stop a rider,** which walked through its host and clung on elsewhere | Bodies no longer pass through bigger bodies, so the side that is approached is the side that counts. Locking jaws now slip off slime nearly every time |
| **A tail that sheds bought a few beats.** The hunter let go and seized it again at once | Whatever held the tail is left busy with it for a while, and eats it |
| **Ink hid nothing** once its owner left the cloud | A cloud hides what is behind it as well as what is in it |
| **Eyes facing forward found no more prey than eyes on the sides.** Far and narrow covered the same ground as near and wide | They see farther than before: 1.6 times, not 1.35 |
| **A plain mouth killed as often as jaws** when the hunter was faster than its prey | No rule changed. Jaws pay where every meeting is one bite: two meetings kill, where a plain mouth needs four |
| **Whiskers lengthened the reach of a bite** | They feel farther but do not bite farther |
| **A gland gave little more than a shared meal** | With a gland, giving costs the giver half as much and feeds the other more |
| **Puffing up, crouching and playing dead were never seen.** A pose was cleared before anyone else could look | A pose lasts until its owner next acts |
| **One act that could not be done blocked every other.** A sting still refilling used up the beat, so its owner never bit | What cannot be done this beat does not use the beat up |
| **A hunter overshot prey that stood still,** walked through it and lost sight of it | Approach stops on arrival, and a body turns to what it acts on |
| **Prey stopped running as soon as the hunter was behind it,** in the gap its eyes cannot see | The stock prey used in tests has a fear that lasts, and wandering carries on from the way a body is already going. This is a recipe, not a rule: a brain without it is caught, which is how it should be |
| **Hatchlings started with more than their egg cost** | A young one starts with what its egg held |

### What the tests do not show

- That anything is balanced. A part can pass and be far too strong.
- That the settings are common. Some are narrow: a compass pays when the only food is out of sight to the north.
- The organs by name. A watcher sees a body that starves later or sprints longer, not the organ.

## 2. Brains: every word of the vocabulary

Status on 28 November: every word has been through its tests, and the four findings they left open were settled in step 3.4 (section 3): the wander dial has two settings, pointing passes, one breeder with helpers passes in a new setting, and mating once is no longer a setting. The vocabulary is 350 words in 70 families. The tables below are written from the suites' kept results by `node design/checks/mech/record.js`.

### 2a. The words a brain notices with

Run with `node design/checks/mechaudit.js words`; the scenes are in `design/checks/mech/words.js`. For each family there is one small scene for each word, built so that the word should be true in it. Every word of the family is asked in every scene. A word passes when it is true in its own scene and its row of answers differs from every other word's row. Words that point (directions, which one) are checked by where they point, and moments by making them happen.

**Result: 243 of 243 words in 47 families are told apart from their neighbours.** That count includes whose a mark is (four words) and the six rules for what attention costs. This answers two of the four questions for these words: each changes something, and none is another under a second name. Whether each family pays in play is shown by the acts that use them, below and in section 3.

What it found, each now with its own rule:

| Finding | What was done |
|---|---|
| **A stranger and one of another home were the same thing** | A stranger is neither family nor of my home. One of another home may still be family |
| **Everyone was family** when no family had been set | Family needs a family to belong to |
| **Low water and the tide being out were the same thing** | Low water is a river or a pool in a dry spell, and has nothing to do with the tide |
| **A remembered place and the way toward it were the same thing** | The place itself is noticed from within reach. The way toward it is known from anywhere |
| **Fighting was never true on the first beat** of a world | A slip in the rule, put right |

### 2b. The words a brain acts with

Run with `node design/checks/mechaudit.js acts`; the tests are in `design/checks/mech/acts.js`. They are the same four questions as for bodies: one brain with the word, without it, and with its nearest neighbour in its place.

**Result: 56 of 56 pass.**

| Word | Verdict | Setting | With it against without | Told from its neighbour | What a watcher sees |
|---|---|---|---|---|---|
| approach | Passes | Food it can smell | 20.1 against 2.7 bites eaten in 400 beats | stay near: 3.3 in the same setting | It walks up to the food and eats; told only to stay near, it stops short and never touches it |
| move away | Passes | A hunter in open country | 558 against 288 beats lived of 600 | keep apart: 0 against 42 bites eaten beside a big animal that only bites what touches it | It runs and keeps running |
| keep apart | Passes | A hunter that rushes anything it sees within its short sight | 600 against 465 beats lived of 600 | move away: 42 against 0 bites eaten beside a big harmless animal | It keeps its distance, and the hunter never sees it |
| stay near | Passes | A parent that walks steadily on | 365 against 92.9 beats within 40 of its parent, of 400 | approach: 30.2 against 9.1 mean distance from its parent | It trails after its parent at a little distance |
| go the same way | Passes | A leader that walks steadily on | 400 against 92.9 beats within 40 of its leader, of 400 | head off: 11.8 against 1.3 mean distance from a leader that stands still, facing east | It turns to the leader's heading and travels beside it |
| head off | Passes | Prey faster than the hunter runs across its front | 2.5 against 0 kills of 4 in 300 beats | go the same way: 0 in the same setting | It runs to where the prey will be and meets it; told only to approach, it falls in behind and is left |
| circle | Passes | A hunter that is fast in a straight line and slow to turn. The prey runs, and when the hunter is on it, it circles | 530 against 414 beats lived of 600 | go along: 414 in the same setting | It runs round the hunter, always at its side or behind, and the hunter cannot bring its jaws to bear; running straight, it is caught |
| go along | Passes | A trail of its kind's marks leads to food far off | 14.4 against 0 bites eaten in 560 beats | circle: 12.7 in the same setting | It follows the line of marks to the food; told to circle, it goes round the first marks it finds |
| face | Passes | A hunter comes from any side at an animal with a shell on its front only | 76 against 31 beats lived of 400 | hold still: 31 in the same setting | It turns its shell to the hunter; holding still, it is bitten wherever the hunter arrives |
| wander | Passes | Food scattered beyond where it can see, and no nose to find it | 25.8 against 0 bites eaten in 600 beats | hold still: 0 in the same setting | It drifts about and comes on food by chance; standing where it is, it sees none |
| hold still | Passes | A hunter that hunts by eye, and prey that matches the ground | 385 against 259 beats lived of 700 | rest: 483 against 288 beats lived when the hunter has seen it | It freezes and the hunter walks past; one that keeps moving is seen |
| sprinting | Passes | A hunter in open country | 558 against 449 beats lived of 600 | creeping: 370 in the same setting | It runs flat out and gets away |
| creeping | Passes | A dark night; prey that feels movement and bolts | 2.1 against 0 kills of 5 in 600 beats | sprinting: 0.1 in the same setting | It creeps up unfelt and takes them; at any other pace they feel it coming |
| normal pace | Passes | A dark night, food to be found, and a hunter that feels for movement | 485 against 344 beats lived of 600 | creeping: 22.1 against 17.3 bites eaten in 500 beats | At a walk it is felt only from close by; at a sprint the hunter feels it from twice as far and comes |
| bite | Passes | Food it can smell | 20.1 against 0 bites eaten in 400 beats | grab: 0 in the same setting | It eats; told to grab, it picks the food up and carries it about hungry |
| rest | Passes | No food at all | 5070 against 2901 beats lived of 6000 | hold still: 2901 in the same setting | It lies down, uses little, and lasts far longer |
| lay | Passes | Pairs, with plenty of food | 24.2 against 0 young and eggs after 900 beats | drop: 0 in the same setting | Eggs appear, and then young |
| mate | Passes | Pairs, with plenty of food | 24.2 against 0 young and eggs after 900 beats | tend: 0 in the same setting | Two meet, and one of them goes off to lay |
| grab | Passes | Food lying about, and a larder to fill | 4 against 0 pieces in the larder after 600 beats | bite: 0 in the same setting | It picks food up and carries it home; told to bite, it eats where it stands and the larder stays empty |
| drop | Passes | Food lying about, and a larder to fill | 4 against 0 pieces in the larder after 600 beats | give: 0 in the same setting | It sets its load down in the larder and goes back for more; without the word it carries the first piece for ever |
| give | Passes | Six newborn that cannot feed themselves, and one parent | 5.8 against 0 young alive after 3000 beats, of 6 | tend: 0 in the same setting | It feeds them and they live; tended but not fed, they starve |
| tend | Passes | Six newborn with enough inside them to last, and one parent | 2 against 0 young grown up after 500 beats, of 6 | give: 0 in the same setting | Tended, they are grown in a third of the time |
| roll | Passes | Two small riders cling to its back and feed on it | 4.9 against 47 bites its riders get in 600 beats | shed: 47 in the same setting | It rolls, and they are thrown off and crushed |
| cling | Passes | A big animal that runs when bitten, and small ones that feed on it | 50 against 5 bites the riders get in 600 beats | grab: 5 in the same setting | They take hold and ride, feeding as they go; without a hold they get one bite and are left behind |
| let go | Passes | It rides a bigger animal that walks past food far from where it started | 35.7 against 0 bites eaten in 700 beats | drop: 0 in the same setting | It lets go as it passes the food, and eats; without the word it is carried on past |
| hide | Passes | A hunter, and an animal with a shell on its back | 168 against 41.3 beats lived of 500 | hold still: 37.5 in the same setting | It pulls in under its shell and the hunter can do little to it |
| shed | Passes | A hunter with locking jaws, and prey with a tail that sheds | 479 against 420 beats lived of 500 | roll: 453 in the same setting | It is seized, drops its tail and runs |
| sting | Passes | A hunter runs it down from behind; it has a sting at its rear | 539 against 425 beats lived of 600 | bite: 425 in the same setting | It stings, and the hunter can only crawl after it |
| spray | Passes | A hunter a little faster than its prey, which carries ink | 480 against 425 beats lived of 600 | glow: 425 in the same setting | A cloud goes up between them and the hunter loses it |
| glow | Passes | A night that does not end; they have lights | 21.1 against 4.7 young and eggs after 900 beats | show: 4.7 in the same setting | They light up, find each other and breed; a display without a light is not seen in the dark |
| puff up | Passes | A hunter that takes what is smaller than itself; it has a crest | 507 against 287 beats lived of 600 | crouch: 387 in the same setting | It stands and puffs up, and the hunter leaves it |
| play dead | Passes | A hunter that wants live prey | 546 against 287 beats lived of 600 | crouch: 387 in the same setting | It drops and lies still, and the hunter walks over it |
| crouch | Passes | A hunter that hunts by eye, on open ground | 429 against 275 beats lived of 700 | hold still: 261 in the same setting | It flattens itself and is seen only from a third as far |
| mark | Passes | One of its kind walks to distant food. Another comes to the same starting place afterwards | 35.8 against 0 bites eaten by one that comes later | call: 0 in the same setting | The first leaves a line of marks and the second follows it; a call is gone by the time the second arrives |
| wipe | Passes | A trail of its kind's marks leads to food. A thief of another kind follows such trails. It walks home along the trail | 5.7 against 36 bites a thief gets, of the food at the end of the trail | mark: 36 in the same setting | It rubs the marks out behind it; the thief comes to where the trail stops and casts about |
| dig | Passes | Open ground with nowhere to hide. A hunter arrives after a while | 800 against 516 beats lived of 800 | build: 516 in the same setting | It digs a hollow, and is down it when the hunter comes |
| build | Passes | A hard frost, material lying about, and eggs to lay at nightfall | 5 against 0.8 young hatched after a frosty 700 beats | drop: 0 in the same setting | It carries material together, builds a nest and lays in it; eggs laid on bare ground freeze |
| call | Passes | A hunter comes up behind its kin, who are far off and looking the other way. It sees the hunter | 591 against 553 beats its kin live, of 600 | show: 553 in the same setting | It calls and they run; a display behind their backs is not seen |
| show | Passes | Two of a size at one small pile of food. The other backs off from a threat it can see | 12 against 6.3 bites eaten of about 12 | call: 6.3 in the same setting | It shows a threat, the rival draws back, and it eats |
| raise | Passes | A hunter of middling speed in open country | 558 against 398 beats lived of 600 | calm: 398 in the same setting | Its fear outlasts the sight of the hunter, and it keeps running after the hunter has dropped behind where it cannot see |
| calm | Passes | A big harmless animal passes by once. Its fear does not fade by itself | 36 against 0 bites eaten in 900 beats | raise: 0 in the same setting | When the big one has gone it calms down and goes back to feeding; without the word it cowers for the rest of its life |
| hurry | Passes | Four of a kind, each lit for half of a slow rhythm of its own | 89.7 against 26.9 beats on which all four are lit together, of the last 300 | raise: 26.9 in the same setting | Each sees another light up and hurries its own; after a while they pulse together |
| ping | Passes | A dark night; it can make a call that comes back | 4.6 against 0.7 kills of 5 in 600 beats | call: 0.7 in the same setting | It calls, and for a moment knows where everything near it is |
| the one it is facing | Passes | A hunter that backs off when hurt. It has a sting at its front, turns to face what frightens it, and stings when afraid | 500 against 274 beats lived of 500 |  | Afraid, it stings whatever is in front of it. Without the aim, being afraid points at nothing and the sting never goes in |
| only when | Passes | Food found by eye, through days and nights | 52.8 against 0.3 bites eaten in four days | not when: 5.7 in the same setting | It rests only at night and feeds by day; resting whenever it can, it starves, and resting only by day it blunders about in the dark |
| not when | Passes | Food found by eye, through days and nights | 40.5 against 0.3 bites eaten in four days | only when: 15.3 in the same setting | It rests except by day, and feeds by day |
| more when | Passes | Food lies round a big animal it is afraid of, which is in fact harmless | 2.8 against 0 bites eaten in 500 beats | less when: 0 in the same setting | When it is hungry enough its hunger wins and it goes in to feed |
| less when | Passes | Food lies round a big animal it is afraid of, which is in fact harmless | 2.8 against 0 bites eaten in 500 beats | more when: 0 in the same setting | When it is hungry its fear counts for less and it goes in to feed |
| strong | Passes | A hunter, in country full of food it would like to stop for | 513 against 344 beats lived of 600 | normal strength: 369 in the same setting | Its fear is stronger than its appetite and it does not stop |
| weak | Passes | Food lies round a big animal it is afraid of, which is in fact harmless | 37.8 against 0 bites eaten in 500 beats | normal strength: 0 in the same setting | Its fear is slight and it feeds under the big one's nose |
| normal strength | Passes | A hunter, in country full of food that tempts it a little | 531 against 354 beats lived of 600 | strong: 37.6 against 0 bites eaten beside a big harmless animal | An ordinary fear outweighs a slight appetite and it runs; a slight fear only matches it, and it dithers |
| close | Passes | Food round a big animal that bites whatever touches it | 37.8 against 0 bites eaten in 500 beats | mid: 0 in the same setting | It keeps just out of reach and can still get at the food |
| mid | Passes | A hunter that lunges at whatever comes near it | 600 against 561 beats lived of 600 | far apart: 522 against 600 beats lived of 600 | It keeps beyond the lunge; keeping only a little apart, it is inside it |
| far apart | Passes | A hunter that rushes anything it sees within its short sight | 600 against 460 beats lived of 600 | mid: 509 in the same setting | It keeps so far off that the hunter never sees it |
| wide | Passes | The food is all far away, there is not long to find it, and it has no nose | 6.9 against 3.5 bites eaten in 900 beats | tight: 31.5 against 52 bites eaten on one small patch | It strikes out in long straight runs and comes on the food; turning tightly, it never leaves where it began |
| tight | Passes | One small patch where food keeps coming up, and it has no nose | 52 against 31.5 bites eaten in 2500 beats | wide: 3.5 against 6.9 bites eaten when the food is far away | It turns and turns about the patch and is there when food comes up; ranging wide, it leaves and does not find its way back |

What the tests found:

| Finding | What was done |
|---|---|
| **Tight and medium wandering cannot be told apart,** even on 48 maps. A body's turn rate caps how tightly it can wander, so both come to the same thing | **Settled in step 3.4:** the dial has two settings, tight and wide, and medium is cut. Long, big and front-heavy bodies cannot wander tightly at all, which is a consequence worth keeping |
| **Circling a prey never led to a bite.** A body moves the way it faces, so one that goes round its prey is never facing it | Circle is kept for what it does do: a small animal that circles a hunter which is fast but slow to turn stays at its flank, out of the jaws. Running straight, it is caught |
| **A hunter circling at a sprint cannot close.** Its turning circle is wider than its reach | Kept: it follows from turn rate and speed |
| **Go along went round a creature** as if it were a line | A line is an edge, a bank, a wall or a trail of marks. A creature is not one |
| **Sprinting to food cost nothing.** The rule that a sprinter smells nothing only made it stutter | No rule changed. A walk pays where something listens: a hunter that feels for movement feels a sprinter from twice as far |
| **An act set off by something seen far away does not fire.** How strongly a sight pulls falls with distance, and an act needs half strength | Kept, and to be written into the vocabulary's notes: a pose or a call meant for a distant threat has to be a strong instinct |
| **Crouching halved the distance it was seen from, and that was not enough** to matter | A crouching body is seen from a third as far |
| **Hiding in a shell bought little** | A withdrawn body takes a twentieth of a bite, not a tenth |
| **Eggs laid at the edge of a nest were not in it** | A nest it stands in or touches takes the eggs |
| **An empty slot in a brain stopped the world** | A slip in the stand-in, put right |

### 2c. The words a mood is set with, and the ten mood functions

Run with `node design/checks/mechaudit.js moods`; the tests are in `design/checks/mech/moods.js`.

**Result: 20 of 20 pass.**

| Word | Verdict | Setting | With it against without | Told from its neighbour | What a watcher sees |
|---|---|---|---|---|---|
| quickly | Passes | Deep dusk. A hunter that finds warm bodies is seen only when it is nearly on them | 413 against 324 beats lived of 600 | normally: 337 in the same setting | It is afraid at the first glimpse and gone; a fear that takes longer to rise is still rising when the jaws close |
| normally | Passes | Broad day. A hunter is seen from far off | 483 against 289 beats lived of 600 | quickly: 130 against 76.1 bites eaten in 800 beats | Its fear has risen long before the hunter arrives; a fear that rises slowly has not |
| slowly | Passes | A harmless neighbour that calls now and then | 130 against 76.1 bites eaten in 800 beats | normally: 289 against 483 beats lived of 600 | One call does not frighten it and it goes on feeding; a fear that rises quickly stops it every time |
| briefly | Passes | A harmless neighbour that calls now and then, and a fear that rises quickly | 127 against 0.2 bites eaten in 800 beats | a while: 74.2 in the same setting | It starts at each call and is feeding again at once |
| a while | Passes | A harmless neighbour that calls now and then, and a fear that rises quickly | 74.2 against 0.2 bites eaten in 800 beats | a long time: 0.2 in the same setting | It stops for a few moments at each call and then feeds again; a fear that lingers a long time never lets it feed |
| a long time | Passes | A hunter of middling speed in open country, which drops behind where the prey cannot see it | 558 against 377 beats lived of 600 | until calmed: 36 against 0 bites eaten in 900 beats | Its fear outlasts the sight of the hunter and it keeps running; a fear that is gone at once lets it stop while the hunter is still behind it |
| until calmed | Passes | It hatches in a burrow, wanders far off, and long afterwards a hard frost comes. The burrow is the only shelter | 1500 against 573 beats lived through a frost, of 1500 | a long time: 573 in the same setting | It still knows the way home, and goes; a memory that only lingers a long time has faded, and it dies in the open |
| kicks in low | Passes | Deep dusk. A hunter that finds warm bodies is seen only when it is nearly on them, and fear rises at the ordinary rate | 389 against 335 beats lived of 600 | kicks in at half: 337 in the same setting | A little fear is enough to make it run, and it runs in time |
| kicks in at half | Passes | A harmless neighbour that calls now and then, and a fear that rises quickly | 74.2 against 12.5 bites eaten in 800 beats | kicks in high: 107 in the same setting | It stops at each call, but not for long; a fear that kicks in low keeps it frozen most of the time, and one that kicks in high barely stops it at all |
| kicks in high | Passes | A harmless neighbour that calls now and then, and a fear that rises quickly | 107 against 12.5 bites eaten in 800 beats | kicks in at half: 74.2 in the same setting | It takes a great deal to frighten it, and it barely pauses in its feeding |
| Bond | Passes | A young one, its parent that walks steadily on, and three other adults milling about | 500 against 369 beats within 30 of its own parent, of 500 | Place: 369 in the same setting | It follows the one it first knew, through the others; without the bond it follows whichever is nearest and is soon with a stranger |
| Place | Passes | It hatches in a burrow, wanders far off, and then a hard frost comes. The burrow is the only shelter | 1500 against 573 beats lived through a frost, of 1500 | Bond: 573 in the same setting | It knows where it was born and goes back there |
| Rhythm | Passes | A dark night. A family keeps together by calling, and a hunter that listens for calls prowls not far off | 564 against 124 beats lived of 600 | Count: 123 against 0 bites its kin eat in 600 beats | They call in a slow pulse, enough to keep together and too little for the hunter to home on; calling without pause, they bring it straight to them |
| Count | Passes | A harmless neighbour that calls now and then. Its fear rises quickly | 132 against 74.2 bites eaten in 800 beats | Rhythm: 60.7 in the same setting | It takes three calls close together to frighten it, and one call at a time never does; without the count every call stops its feeding |
| Born with | Passes | Six that lay, and a small animal that eats every egg it finds | 203 against 153 young hatched in 1500 beats | For life: 153 in the same setting | A third of them are born guards: they go for the egg-eater and kill it, and the eggs hatch |
| Catching | Passes | Three with their backs to a hunter. One of their kind, in front of them, sees it | 500 against 256 beats lived of 500 | Learn: 256 in the same setting | They see fear on the one that faces them, take fright themselves and run, without ever seeing the hunter |
| Learn | Passes | Food all about, and big animals of another kind that bite whatever touches them | 900 against 115 beats lived of 900 | Catching: 115 in the same setting | Bitten once, it knows that kind and keeps clear of it; without the lesson it walks into them again and again |
| Takes over | Passes | A hunter, in country full of food that it wants badly | 556 against 364 beats lived of 600 | Habit: 358 in the same setting | Once afraid it has no thought for food and runs; without that, appetite outweighs fear and it stops to eat |
| Habit | Passes | It is drawn alike to rocks and to scrub. There is food by the rocks. In the scrub there is only a small animal that bites | 18.4 against 0 bites eaten in 2000 beats | Takes over: 0 in the same setting | Each bite it takes in the scrub makes the scrub draw it less, until it wanders off and finds the rocks. Without the habit it goes back to the scrub for as long as it lives |
| For life | Passes | A colony of helpers whose one breeder has died. Only a breeder lays | 110 against 0 young hatched in 1500 beats | Born with: 0 in the same setting | With no breeder in sight, one of them slowly changes, grows into a breeder and begins to lay. Without that the colony dies out |

"Raised by" and "calmed by" are the acts raise and calm seen from the mood's side, and are covered by those two tests in 2b.

What the tests found:

| Finding | What was done |
|---|---|
| **A remembered place was never forgotten,** whatever its mood was set to | A place is remembered for as long as any of its mood is left. A memory meant for life is one that lasts until calmed |
| **A weak pull still held a body's heading** once it had arrived somewhere, so it could not wander off | A body that has arrived turns to the thing only while it stays |
| **A habit could not weaken below a fifth,** and a fifth is enough to hold a wandering animal in place for ever | A habit can weaken almost to nothing |
| **An animal set to grow up slowly died of old age on the day it grew up** | However long it takes to grow up, it has a life after that |
| **Born watchers did not pay.** A call set off by a sight fires only when the hunter is already close, and feeders look up between bites anyway | "Born with" is shown with born guards, which kill an egg-eater. Whether sentinels can be made to pay is a question for the behaviours in section 3 |
| **A count needs a mood that fades between events,** or single events add up over a lifetime | Kept: a count with a lingering time is "this many, close together" |

### 2d. Signals, and the settings for a whole species

Run with `node design/checks/mechaudit.js species`; the tests are in `design/checks/mech/species.js`.

**Result: 26 of 26 pass.**

| Word | Verdict | Setting | With it against without | Told from its neighbour | What a watcher sees |
|---|---|---|---|---|---|
| a call heard far | Passes | It finds food and calls. Three of its kind are a long way off, hungry, with no way to find the food themselves | 96 against 0 bites its kin eat in 400 beats | a call heard near: 0 in the same setting | The call carries to them and they come; an ordinary call does not reach |
| a call heard near | Passes | A dark night. A family keeps together by calling, and a hunter that listens for calls is prowling not far off | 553 against 124 beats lived of 600 | a call heard far: 124 in the same setting | Their calls reach each other and no farther; an ordinary call brings the hunter |
| a mark that lasts | Passes | One of its kind walks to distant food, marking as it goes. Another comes to the start a good while afterwards | 16.4 against 0 bites eaten by one that follows the trail later | a mark that fades soon: 0 in the same setting | The trail is still there to follow; an ordinary mark has faded |
| a mark that fades soon | Passes | The food at the end of a trail has all been eaten, and there is new food near the start. Another of its kind comes to the start | 14.2 against 0 bites eaten in 500 beats | a mark that lasts: 0 in the same setting | The stale trail has gone, and it finds the new food; a trail that is still there leads it a long way to nothing |
| a display | Passes | Two of a size at one small pile of food. The other backs off from a threat it can see | 12 against 6.3 bites eaten of about 12 | a call heard near: 6.3 in the same setting | It shows a threat, the rival draws back, and it eats |
| facing while showing | Passes | A scout that remembers where it found food, two and a half times as far off as they can see. A follower beside it has never been there | 13.1 against 4.8 bites the follower eats in 700 beats |  | The scout turns toward the place as it shows, and the follower sets off the way it points, keeps to that line for as long as the dance stays with it, and finds the food. A scout that shows without turning sends the follower anywhere |
| alone | Passes | One founder on its own, with plenty of food | 12 against 0 more of them after 900 beats | splitting: 6 in the same setting | It lays without a mate and founds a population; one that needs a mate leaves nothing |
| splitting | Passes | Plenty of food, and an animal that eats every egg it finds | 43.6 against 2.6 more of them after 1200 beats | alone: 30.4 in the same setting | It divides in two with no egg for anything to eat; the ones that lay feed the egg-eater |
| both sexes in one | Passes | Two founders, whatever sex chance gives them | 310 against 25 more of them after 1200 beats | in pairs: 25 in the same setting | Any two can breed, and both lay; of two that are each one sex, half the time they are the same sex and leave nothing |
| in pairs | Passes | Four founders, two of each sex, with plenty of food | 75 against 0 more of them after 1200 beats | alone: 468 in the same setting | They pair and breed |
| one breeder with helpers | Passes | A home in a burrow, a walk from the feeding ground, where a hunter of small things waits and is too big for the burrow. One breeder that is mostly brood organ, one male and four helpers with a gland; only the breeder lays | 13 against 3.1 young raised to full size in 1500 beats, from six | in pairs: 3.1 in the same setting | She stays at home and lays. The young stay there too; the helpers feed, come home and give her and the young what they have. In pairs, the young have to go to the feeding ground themselves, and the hunter takes them |
| share of each sex and form | Passes | Pairs with plenty of food, over several generations | 241 against 134 more of them after 1800 beats | a rule on the mix: 103 in the same setting | Most of each brood are daughters, and the numbers climb faster than with as many sons as daughters |
| a rule on the mix | Passes | Layers, with an animal of another kind in sight. Guards are a second form | 20.8 against 0 guards among the brood after 700 beats | share of each sex and form: 10.7 in the same setting | When one of another kind is in sight the brood is all guards; with a fixed share most of the brood are still layers |
| the mother dies after laying | Passes | No food for the young but what their mother leaves | 8 against 1.9 young alive after 1900 beats | nothing: 1.9 in the same setting | She dies at the nest and her brood feed on her; where she lives, they starve round her |
| the father dies after mating | Passes | Pairs with nothing else to eat | 4.7 against 3.3 eggs laid in 800 beats | nothing: 3.3 in the same setting | He dies when they have mated, she eats him, and lays the more for it |
| nothing | Passes | Plenty of food, and time for many clutches | 39.9 against 6 more of them after 1500 beats | the mother dies after laying: 6 in the same setting | She lives to lay again and again |
| many small | Passes | Plenty of food and no enemies | 23.9 against 6 more of them after 900 beats | a few large: 6 in the same setting | Clutches of many, and most of them make it |
| a few large | Passes | Nothing for the young to eat for a long while | 3 against 0 young alive after 1700 beats | many small: 0 in the same setting | Each hatches big, with enough inside it to reach the next meal; the small ones hatch hungry and die |
| kept inside until they hatch | Passes | Plenty of food, and an animal that eats every egg it finds | 60.4 against 33.7 more of them after 1200 beats | laid: 33.7 in the same setting | There is never an egg on the ground to be eaten; the young are born alive |
| laid | Passes | A hunter of middling speed, and mothers carrying a brood | 600 against 487 beats the mothers live, of 600 | kept inside until they hatch: 487 in the same setting | She has laid and runs light; one that carries her brood inside her is slow, and is caught |
| wait for a season | Passes | Eggs laid in a burrow in autumn, and a winter of hard frost | 8 against 0 young alive in the spring | hatch at once: 0 in the same setting | The eggs lie in the burrow all winter and hatch in spring; hatched at once, the young meet the frost |
| hatch at once | Passes | A good season with plenty of food | 23.9 against 0 young out of the egg after 900 beats | wait for a season: 0 in the same setting | The young are out and feeding while the eggs of the others are still waiting |
| once, with everything | Passes | A season too short for more than one clutch | 18 against 12 eggs and young after 250 beats | repeatedly: 12 in the same setting | She puts everything she has into one great clutch |
| repeatedly | Passes | Plenty of food, and time for many clutches | 39.9 against 12 more of them after 1500 beats | once, with everything: 12 in the same setting | She lays, feeds and lays again |
| adults sleep through a season | Passes | A winter with nothing to eat | 4 against 0 alive at the end of a winter with no food, of 4 | no sleep: 0 in the same setting | They sleep through it, using almost nothing, and wake thin in spring; the ones that stay awake starve |
| no sleep | Passes | A mild winter with food about | 454 against 367 more of them after a mild winter | adults sleep through a season: 367 in the same setting | They feed and breed all winter while the sleepers lie still |

The six words for what attention costs are rules, not choices. Each is checked in `mechaudit.js words`: a notice that is true without the rule is false with it (6 of 6). Four of them also decide a test above: creeping, a walk against a sprint, resting against holding still, and hiding.

What the tests found:

| Finding | What was done |
|---|---|
| **An instinct to lay "always" starved its owner.** An act that could not be done still used up the beat, so the animal never fed. It had also made the first Rhythm test pass for the wrong reason | Laying, mating, building, rolling, giving and tending no longer use the beat when they cannot be done. Rhythm was tested again in a fair setting (calling in pulses) and passes |
| **Eggs that "wait for a season" hatched at the start of winter** when laid in autumn | They lie through whatever is left of the year and hatch when spring comes |
| **One breeder with helpers does not pay.** Six in a colony leave far fewer young than three pairs, even with the helpers feeding the breeder | **Settled in step 3.4.** It was tested where it had nothing to do. It passes where the young are in danger at the feeding ground and stay at home to be fed, the queen is mostly brood organ and the helpers have a gland. Two rules changed to get there: a large brood organ is ready to lay again sooner, and giving loses half on the way without a gland |
| **Mating each time has no advantage over mating once for life** | **Settled in step 3.4 by cutting the choice.** Mating once was always better, so it is no longer a setting: it belongs to the one breeder of a home |
| **Pointing is not shown.** A follower takes the heading of a scout that shows while facing a remembered place, but over a long walk it drifts off the line and misses the food | **Settled in step 3.4.** What holds the line is a mood the dance raises: while it lasts the follower ranges wide, which carries on the way it is going. Food two and a half times as far off as they see: 13.1 bites against 4.8 |
| **A call set off by a sight far away never fired,** again | The same finding as in 2b. The far-call test uses a call set off by touching food |
| **The mother's death and the father's death each needed a use** | Both are shown as food: her brood feed on her, and the female eats him and lays the more for it. The owner agreed this meaning on 17 November |

## 3. The promised behaviours

This section is in the order the work was done. Step 3.3, on 28 November: every behaviour the documents promise was written out in full and run, **216 behaviours, of which 85 passed all four tests** as first written. Three could not be written, 66 did not do what they say and 62 did what they say but did not pay. None was rewritten to pass. Step 3.4 then settled the failures in three rounds, recorded further down: after it **153 pass**, and the table of counts just below is the first one, kept as it was.

**How it is done.** Each behaviour is written in full in the notation of `design/neural-blocks.md`, as a player would read it. `design/checks/rig/script.js` reads that notation into the rig, so what is tested is the text itself. The entries are in `design/checks/mech/library/`, one file for each source, each entry with a body the species sheet allows, a setting, and the plainer versions of the same animal that it has to beat. Run with `node design/checks/mechaudit.js library [group or name]`. `node design/checks/mech/verdicts.js` makes one table of verdicts, `design/checks/mech/library-results/verdicts.md`, from the kept results.

| Test | Passes when |
|---|---|
| It can be written | The whole program is read, and every word in it is one the rig has a rule for |
| It fits | It is within the cap that keeps a brain readable: six moods, twenty-four instincts, two conditions on any one instinct |
| It does what it says | Run in the rig, the count that shows the behaviour reaches what the entry says it should |
| It pays somewhere | It does better than each plainer version, by more than the noise from map to map |

**Who wrote them.** Five recipes by the main thread; the rest by seven agents, one source each, told to write only their own file, to change no rule, and to leave a failure failing with its reason. Each agent's report is kept beside the results as `design/checks/mech/library-results/report-*.md`. The main thread then ran every group itself; the counts below are from that run.

| Source | Behaviours | Pass | Cannot be written | Do not fit | Do not do it | Do not pay | Gaps in the notation |
|---|---|---|---|---|---|---|---|
| Tested recipes (`neural-blocks.md`, section 11) | 5 | 3 | 0 | 0 | 1 | 1 | 0 |
| Tested recipes, the last three (`neural-blocks.md`, section 11) | 3 | 1 | 0 | 0 | 2 | 0 | 0 |
| Atlas: finding the way, feeding, staying alive (`neural-blocks.md`, section 12) | 44 | 13 | 0 | 0 | 18 | 13 | 1 |
| Atlas: day and year, breeding, raising young (`neural-blocks.md`, section 12) | 25 | 8 | 0 | 0 | 13 | 4 | 1 |
| Atlas: living in groups, colonies, talking (`neural-blocks.md`, section 12) | 26 | 6 | 1 | 0 | 11 | 8 | 4 |
| Atlas: beyond nature; seasons, journeys and societies; ways through the year (`neural-blocks.md`, section 12; `life-cycles.md`, section 7) | 35 | 16 | 2 | 0 | 10 | 7 | 2 |
| Societies (`social.md`, section 5) | 35 | 6 | 0 | 0 | 5 | 24 | 20 |
| Builds (`body.md`, section 12) | 23 | 17 | 0 | 0 | 2 | 4 | 9 |
| The twenty presets (`presets.md`, section 3) | 20 | 15 | 0 | 0 | 4 | 1 | 1 |
| **All** | **216** | **85** | 3 | 0 | 66 | 62 | 38 |

A verdict names the first test a behaviour fails. The row for each behaviour, with its count, the plainer versions and the reason for a failure, is in `verdicts.md`.

**What the counts mean.** Everything fits the cap, and all but three can be said: the vocabulary is wide enough. The failures are of three kinds, and only the first is about the behaviours themselves.

1. **The stand-in has faults** that no word test caught, because they only show when words are used together. One fault (an approach stops just short of a place) breaks every behaviour that hides, nests, sleeps or stores under cover.
2. **The stand-in's world is too kind.** Social behaviours do what they say and still lose to animals that live each for itself, because nothing in the test worlds is scarce or dangerous enough for help to matter. Twenty-four of the thirty-five societies fail this way.
3. **Some behaviours are not worth having as written.** They are beaten by something plainer for a reason that would hold in the game too.

### What step 3.4 has to settle

Each line says how many of the seven reports found it.

**A. The notation and its reader.** None of these changes a rule of the game.

| Gap | Found by |
|---|---|
| Two settings in one pair of brackets, "(strong, sprinting)", stop the reader. The document's own examples are written this way | 7 |
| A word the reader does not know is read as a feeling that is never true, with no error: "feel movement", "feel upstream", "only in autumn". The first test does not catch it | 4 |
| A block for a sex or a form never ends when the text is indented. A block counts as one of the two conditions. A form's block adds to its sex's block and cannot replace it | 5 |
| Whose mark it is can be written only the long way: `smell a stranger's "Nest"` and `smell no "Queen"` are not read, and `hear no "X"` is read as always true | 4 |
| There is nowhere to write the settings of a species, the mix of a brood, or the body of a form. Two agents carried them as comment lines | 2 |
| "Born with, each with its own kick-in point" cannot be written | 2 |
| Named foods ("flower", "lichen"), a display name of two words, and "no" with a direction are not read | 2 |
| There is no block for a stage of life ("young:", "adult:") | 1 |
| When an entry's run throws, the report stops for the whole group | 3 |

**B. Faults in the stand-in.** Each is a place where the rig does not do what the documents say, or does something no one intended.

| Fault | Breaks | Found by |
|---|---|---|
| An approach to a place, a patch of cover or a region stops two or three steps outside its edge | Nesting ground, Night habits, Winter sleep, any larder, any run to a crevice | 5 |
| A moment ("just bitten") gives a target and no direction, so "move away" from it does nothing | Avoiding where it was hurt, and every reflex | 3 |
| A creature that is carried is still noticed, can still be touched and bitten, and weighs as much as an adult | Carrying young; a pouch for three holds one | 2 |
| A remembered place is set again to where the animal now stands on every beat its mood is raised | Avoiding where it was hurt, Searching where it lost something | 1 |
| A bite on a living carrier feeds the biter nothing, and kills the carrier | Rider, A parasite, Young that eat their host | 3 |
| The gland that gives makes energy from nothing: the giver loses 0.03 and the taker gains 0.12 | Herder passes on it | 1 |
| An act that cannot be done still uses the beat when it is a sting out of its arc, a dig with nothing to dig, or a lay with nothing to lay | Snickets; founders that never lay | 3 |
| Biting turns a body to its prey but does not stop it, so a hunter walks past prey that is stuck | Every hunter needs a second line | 1 |
| A bond stays on a creature that has died | Choosing a target: hunters bound to dead prey | 1 |
| Mating asks only that the other is willing, not that it is the one bonded to | Choosy courtship, Guarding a mate | 1 |
| Camouflage stops working above a quarter of top speed, and a creep is faster than that | Ghost | 1 |
| Sleep costs a ninth of standing still, and resting in the open outlasts frost | Winter sleep, Wintering sleeper, Sleep through it: fat and cover add nothing | 3 |
| Hurrying a rhythm does not bring six animals into step | Breeding all at once, A population on one clock | 1 |
| One scent mark is too faint to set off an act; wiping removes the wiper's own marks; a scent stood on gives no direction; "a stranger's mark" means another kind's although "stranger" means my own kind | Building a mound, Overmarking, Spacing out | 1 |
| Ground burnt on the first beat of a world is not burnt | Frizzles, until the fire was moved | 1 |
| A count of calls counts when calling starts, so two callers out of step are not counted | A raid on a signal | 1 |
| A habit's reward goes to every habit whose notice held lately, not to the one acted on | Trained individuals | 1 |
| Catching raises a mood whatever "not when" says | A wave of panic | 1 |
| Direction words and "my keeper" need no sense: an eyeless animal follows "shallower" | Blibs | 2 |
| Smaller slips: one against one is neither outnumbering nor outnumbered; frost by day on flat ground is never "cold"; under cover by day feels dark; a mother with no family set is not family to her young; giving costs the giver when the taker is full; food carried to a larder still counts against its patch; tending narrows sight to what is near | Several | 1 each |

**C. Rules of the world that keep helping from paying.** From the societies, where thirty do what they say and six pay.

| Rule as it stands | What it stops |
|---|---|
| A female lays one clutch every 300 beats however well she is fed, so one more layer is always worth more than a helper | One breeder, castes, helpers, harems, packs, every hive |
| Young feed themselves from the moment they hatch | Feeding young, nurseries, nurses, helpers at the nest |
| The stock egg-eater and the stock hunter take little | Guards, alarms, sentinels, mobbing, nesting together, swamping |
| Food does not run short inside a test | Territories, larders, restraint in a garden, spacing out |
| One male is as good as another, and all grown males are one size | Choice, contests, harems, sneaks |
| An egg-eater is never full | Mass spawning, breeding all at once |
| "Hold still" and "face" stop all movement, the animal's own rush or flight included | Ambush, Flight distance, Sentinels |
| Puffing up costs nothing | Bluff: puffing at everything is best |

One setting was found in which one breeder with helpers does pay: a queen with five workers raised 22.2 young against 13.5 for the same seven in plain pairs, on a lean feeding ground far from home with egg-eaters about. It was not tried against pairs that tend and guard.

**D. Words and mechanics that are missing.** For each, 3.4 decides: add it, say it another way, or cut the behaviour.

| Missing | Wanted by |
|---|---|
| My own egg; an egg of a stranger of my kind; an egg of another home. An egg that is stolen or adopted keeps its mother's home | Throwing out strangers' eggs, Raiders (twice), Budding, Swarming, Nest parasite |
| A notice that takes two kinds at once: "a bigger male", "a young one of my family", "family older than me" | Contests, Feeding young, Herd led by its elders |
| A single animal that is known: "a familiar one" | Neighbours and strangers |
| Another creature's state: tired, not carrying, fighting ("my Ally one fighting") | A larder of living prey, Snickets, Passing food along, Joining a friend's fight |
| The edge of my own marks | Patrolling a border |
| A form tied to a sex or to a stage of life; a change of sex; looking like the other sex | Tiny clinging mate, Sex change, Sneaks, three presets |
| A small bite that feeds a rider without killing its carrier | Rider, A parasite |
| Something that founds a new home | Founding a new nest, Budding, Swarming |
| A louder call from a stronger instinct | Graded alarm |
| Food that drifts in a current; food that ripens in store; slime that dries; coarse food that needs a big body | Feeding in a current, Blibs, A larder that ripens, Slime body, Bulk grazer |
| Bodies that can be walked over | Living chains |
| Harm from the dead | Removing the dead |
| High ground that gives longer sight; a gap too narrow to pass | Sentinel group, Toll gates |
| Laying without a mate when none is found | Breeding alone |

**E. The presets.** All twenty have a whole brain; fifteen pass. Most need nine to eighteen instincts. In about a dozen places a preset's sheet and its description disagree, and four of them break the preset: Pipkins has a voice and no ears; Snickets is too big to count any adult of the cast as prey, and its sting is at the rear; Pipkins probes without claws and Scrumps eats nuts without a beak; Glumps has no sense but touch. For five that pass (Nubbins, Fibs, Splodges, Clonks, Yips) it has not been checked that the count comes from the trick the description names.

**F. Sources too vague to write.** Castes and Division of labour give no instincts at all. Cheating gives no program. "Choose the best", "hunting roles by signal", "treat as my own" and "hold a territory" do not say what is done. Each agent's report lists its own.

### Step 3.4, first round: the reader and the rules put right

Done 28 November by the main thread, from the seven reports. Nothing here was done to make one behaviour pass: each change is to a fault that several behaviours met, or to a rule that did not do what the documents say. After it the five suites were run again, and then the whole library. **After it: bodies 73 of 73, noticing words all told apart, acting words 56 of 56, moods 20 of 20, signals and species settings 27 of 28. The library stands at 84 of 216:** 59 do not do what they say (66 before), 70 do it and do not pay (62 before), 3 cannot be written. The entries were written round the old faults, so the count of passes has hardly moved; the second round takes each failure in turn.

**The notation.** These change how a brain is read, not what it does.

| Was | Is now |
|---|---|
| Two settings in one pair of brackets stopped the reader | "(strong, sprinting)" is read |
| "feel movement" was read as a feeling called movement, never true, and nothing said so | "feel" followed by a listed feeling, a mood, a ground or a form is a feeling. Anything else is the movement sense. A feeling with no rule fails the first test, and so does a phrase about marks with no rule |
| A block for a sex or a form ran to the end of an indented text | A block is the lines indented under its heading. Where a text does not indent, it runs to the next heading, and "All" ends it. Young, Adult and Old are headings too. The heading is not one of an instinct's two conditions |
| Whose mark could be said only the long way | `smell a stranger's "Nest"`, `smell my home's "Alarm"`, `smell no "Queen"` and `hear no "Here"` are read. "Hear no" was true even while the call was heard; that is put right |
| "Born with" took a share and nothing else | "Born with 0.2, each its own kick-in point" |
| A display's name had to be one word | It can be two |
| Named foods of a world ("flower", "lichen") failed the first test | An entry lists the named foods of its world |
| An entry that threw stopped the whole group | It is reported as failing |

Decided, not changed: the settings of a whole species, the mix of a brood and the body of a form are **not** part of the notation. They are chosen in the designer, and a library entry gives them beside the text.

**The rules of the stand-in.** Each has to be carried into `design/neural-blocks.md` or `design/body.md`.

| Rule | Was | Is now |
|---|---|---|
| Reaching a place | An approach stopped two or three steps outside the edge of cover, a nest or a larder | A place is reached when the animal is well inside it; a remembered spot when it stands on it; a scent when it stands on it; a bank or an edge when it is beside it, as before |
| A moment | "Just bitten" named who did it but not where | It says where: "just bitten → move away" moves away from the biter, and "just lost sight of it → approach" goes to where it was last seen |
| A remembered place | Set to where the animal itself stood, again on every beat | It is where the thing was: the biter, the food, the nest. Where there was no thing, it is where the animal stood |
| Standing on what it moves away from | No direction, so it did not move | It goes the way it faces |
| Holding still, and facing | Stopped all movement, the animal's own flight or rush included | They are pulls like any other. It holds still unless something pulls harder |
| An act on what it touches | Turned the body but did not stop it, so a hunter with no eyes walked past its prey | It stays by what it acts on unless something pulls it away |
| What cannot be done this beat | Did not use the beat for a list of acts | True of every act: a sting out of its arc, a dig with nothing to dig, a lay with nothing to lay, a bite out of reach |
| Biting with nothing named | Did nothing | It bites what it rides, or eats what it carries |
| A rider's bite | A full wound, and no food for the rider | One that rides by a grip feeds as it rides: each bite is a small meal and a fifth of the wound. Locking jaws still wound in full |
| Giving | A gland gave four times what it cost | Nothing is made from nothing. A meal brought up again loses half on the way; a gland gives twice as fast and loses nothing. Nothing is given to one that is full |
| A creature that is carried | Still noticed, touched and bitten, by its carrier too; weighed as much as an adult | One it carries itself, or one in another's pouch, is not there to be noticed. It weighs what it is |
| A bond | Stayed on a creature that had died | Passes to the next one that raises the mood |
| Mating | Asked only that the other was willing | Where the other has chosen (a bond, or the one it faces), it has to be this one |
| A count | Counted the start of an event, so two callers out of step were one | Each new one that sets it off is counted: two callers are two |
| A habit | Rewarded for every habit whose notice had held lately | Rewarded for what was done: the pull that led, or the act carried out |
| Camouflage | Failed at a creep | Works still or creeping, as the body document says |
| Puffing up | Free | A puffed-up body can only shuffle |
| Scent marks | One mark was too faint to set off an act; wiping removed the wiper's own | One fresh mark underfoot is at full strength. Wiping leaves its own marks. A stranger's mark is any that is neither mine nor my home's |
| Sleep | Cost a ninth of standing still | Costs a fifth |
| Cold | A resting body mended as fast as frost wounded it | A cold body does not mend. Cold and warm are felt a little sooner, so frost by day is cold |
| The gap between clutches | 300 beats for every body | Shorter with a large brood organ and longer with a small one |
| An egg's home | The home of its mother, wherever it hatched | The home of the nest it hatches in. Its family is still its mother's |
| A mother | Was not family to her own young unless a family had been set | She is |
| High ground | No farther sight | Up to half as far again |
| Light, and the keeper | Followed without eyes | "Brighter" and "darker" need eyes; the keeper is noticed by eye or ear |
| Smaller slips | | Ground burnt on a world's first beat counts as burnt. Food carried off no longer counts against the stand it grew in. Biting spikes teaches "one that hurt me". Holding on to the ground counts as clinging |

**New mechanics,** each wanted by several behaviours.

| Mechanic | For |
|---|---|
| **Founding and joining a home.** One that digs or builds and then lays there has founded a home, unless it is another room of the home it has. A grown animal that tends or builds in a nest of its kind takes that nest's home. The first is `design/social.md` section 3; the second settles a choice that section left open | Founding a new nest, Budding, Swarming, Raiders |
| **A form can be of one sex,** and a change of form can be a change of sex | Tiny clinging mate, Sex change |
| **Loose food drifts in a current** | Feeding in a current, Blibs |
| **Slime dries** away from water, and faster in the heat | Slime body |
| **Two kinds in one notice:** "a young one of my home", "male bigger than me". It counts as one of the instinct's two conditions | Contests, Feeding young, Herd led by its elders |
| **A bond with a state:** "my Ally one fighting" | Joining a friend's fight |

**The vocabulary: 350 words in 70 families,** three added and three cut.

| Word | Change | Why |
|---|---|---|
| my egg | Added | An egg of my family or my home. "Egg" alone stays another kind's |
| a stranger's egg | Added | An egg of my kind that is neither. Wanted for throwing out a cuckoo's eggs and for raiding |
| tired, of another | Added | "See smaller creature tired": one that is spent, or stung |
| medium, for wandering | **Cut** | It could not be told from tight on 48 maps. The dial has two settings, tight and wide, and wandering with neither word is tight |
| each time; once and lay for life | **Cut** as a setting | Mating once was always the better choice: 34 more of them against 8 where the male does not last, and 30 against 17 even where males bring a gift of food before each clutch. It is no longer chosen. The one breeder of a home keeps what she was given; every other animal mates before each clutch. This also leaves the tiny clinging mate with something to be for |

**Tests changed,** each because a rule it leaned on was a fault.

| Test | Change |
|---|---|
| Bristles and slime against riders; roll | They counted how long the carrier lived. A rider no longer eats its carrier alive, so they count the bites the riders get |
| Gland | Passed on energy made from nothing. The food is now a walk from the young, and the gland pays because nothing is lost in the giving: 2.7 of 6 young alive against 1.8 |
| Shed | Thirty maps, not ten: rolling also throws off locking jaws, and the two are closer than they were |
| Wide, tight | Two settings. The far-food setting is shorter, 900 beats: ranging wide gets there sooner, 7.4 bites against 3.2 |
| The father dies after mating | Run on thirty maps, with mating before each clutch: 4.8 eggs against 3.3 |
| One breeder with helpers | A new setting: a home a walk from the feeding ground, where a hunter of small things waits; a queen that is mostly brood organ, helpers with a gland, young that stay at home and are fed. It passes on thirty maps, but the gain varies a great deal from map to map; the societies in the library are the fuller test |
| Pointing (facing while showing) | The follower is given the mood the library's "Pointing the way" found: seeing the dance raises it, and while it lasts the follower ranges wide, which keeps the line. Food two and a half times as far off as they see; thirty maps: 13.1 bites against 4.8 |

**Still open after this round:** the behaviours that still fail, which go to a second round.

### Step 3.4, second round: each failure settled

Done between 28 November and 4 December. Six fresh agents took one source each, with the corrected rules, and settled every entry that still failed in one of five ways, written into the entry as `settled` with a `why`:

| Settled as | Meaning |
|---|---|
| Fair setting | It had been tested where it had nothing to do. The setting is now the one the idea is for, the same for its plainer versions, and the count is what the idea is for |
| Recipe corrected | The source's recipe was wrong, and the idea can be written another way. The entry's text is the corrected program; the source's own is kept beside it as "as the source writes it" where it differs in substance |
| Merged | It is the same thing as another entry, which is named |
| Cut | It is beaten by something plainer for a reason that would hold in the game too |
| Needs a rule | A rule or a word is missing, and is named. It stays failing |

Each agent's report is kept as `design/checks/mech/library-results/report-round2-*.md`. The societies agent was stopped by a usage limit after settling its last entry and before reporting; its entries carry their reasons, and the account below is taken from them. The main thread then made a third round of rule fixes (below) and ran everything again. The counts are from that run.

| Source | Behaviours | Pass | Given a fair setting | Recipe corrected | Merged | Cut | Need a rule | Fail, not settled |
|---|---|---|---|---|---|---|---|---|
| Recipes | 8 | 6 | 2 | 0 | 0 | 1 | 1 | 0 |
| Atlas: finding the way, feeding, staying alive | 44 | 31 | 13 | 5 | 6 | 2 | 5 | 0 |
| Atlas: day and year, breeding, raising young | 25 | 16 | 6 | 1 | 0 | 1 | 8 | 0 |
| Atlas: living in groups, colonies, talking | 26 | 19 | 9 | 5 | 3 | 3 | 1 | 0 |
| Atlas: beyond nature, seasons, ways through the year | 35 | 26 | 10 | 3 | 2 | 3 | 4 | 0 |
| Societies | 35 | 13 | 4 | 5 | 7 | 11 | 5 | 0 |
| Builds | 23 | 22 | 4 | 1 | 1 | 0 | 0 | 0 |
| Presets | 20 | 20 | 0 | 4 | 0 | 0 | 0 | 0 |
| **All** | 216 | 153 | 48 | 24 | 19 | 21 | 24 | 0 |

**Recipe corrected (24):** Joining a friend's fight; A larder of living prey; Stay and hoard; Following a leader; Castes; Recruiting to food; Building a mound; Founding a new nest; Patrolling a border; Fleeing; Bluff; Playing dead; Leading danger away; Guarding a mate; Carrier; Hobbins; Snickets; Galumphs; Grumbles; Shared larder; Hive with one queen; Hive that replaces its queen; Sex change; Farmer.

**Merged (19):** A queen's mark; Throwing off a rider; Rank; Division of labour; One breeder; Searching where food was; Passing food along; Flight distance; Different alarms; Standing ground in numbers; Sentinels; Caste species; Family with helpers; Bachelor band; Pack; Loose bands that split and merge; Shared nursery; Tasks by age; One colony across many nests.

**Cut (21):** Decoys; Toll gates; Young that eat their host; Neighbours and strangers; Living chains; Overmarking; Staying wary; Hiding in the herd; Throwing out strangers' eggs; Choosing a target; Loner with a territory; Harem; One female, many males; Mass spawning; Nesting colony; Soldiers on demand; Colonies at war; Raiders; Nomad army; Tiny clinging mate; Follower of another species.

**Need a rule (24):** A population on one clock; One sentinel at a time; A raid on a signal; Slow and steady; Learning enemies from others; Stalking; Ambush; Graded alarm; Fighting when cornered; A wave of panic; Basking; Breeding all at once; Contests; Gathering to display; Hanging about a displayer; Breeding alone; A last effort; Helpers; Pack hunt on big prey; Sentinel group; School or flock; Budding; Nest parasite; Sneaks.

**Fail and not settled as merged, cut or needing a rule (0):** .

**Marked merged, cut or needing a rule, yet passing now (1):** Sneaks [needs].

**What the second round found.**

1. **A fair setting has three things the first settings lacked.** An enemy that matters: the stock egg-eater ate nothing in a traced run, because eggs hatch within 160 beats and it wanders without a nose. Food that has to be fetched: a walk from home, or thin and not regrowing. And a count of what the idea is for: a count of bites is capped by appetite, since one plant fills a plain animal, and a feeding head sees only fifteen steps.
2. **Many of the atlas's one-line recipes need a mood to work.** Fleeing stops the moment the animal turns its back unless a fear lingers. Playing dead lasts four beats unless a mood holds it. Leading danger away needs a mood to keep the act going. A bluff aimed at "coming at me" drops as soon as the hunter stands beside it. The corrected programs are in the library, and the rows are marked in the documents.
3. **Castes are forms, not moods.** Written as a mood that switches instincts on one body, a caste is a layer lost. Written as forms, each with its own body, castes pay: 105 against 57.
4. **A hive pays when the young are kept at home.** The recipe that works is the one the species test found: the queen is mostly brood organ, the young stay at home and are fed, the helpers have a gland, and a hunter of small things waits at the feeding ground. Helpers at the nest, tasks by age and a shared nursery merge into it.
5. **What is one animal's gain is not its kind's.** A harem, a territory held against its own kind, a place in the middle of the herd, and war between homes of one kind all do what they say and leave the species no better off, because every grown male of a species is the same body and what one animal wins another of its kind loses. They are cut as things that pay. A player may still write them.
6. **Where nothing differs between one male and another, choosing gains nothing.** Contests, gathering to display and hanging about a displayer are left needing a rule. This is a question for the owner: either males can differ in a way that matters to their young, or courtship is kept for its own sake.

**The third round of rule fixes,** by the main thread, from the second-round reports. Each has to be carried into the documents.

| Rule | Was | Is now |
|---|---|---|
| Turning to what it acts on | Only after the act had succeeded, so a mouth turned away never came round | It turns to what it means to bite, sting or seize as soon as that is in reach |
| Walking and facing | A display aimed at something turned the body, and the body then walked that way | A body that is walking goes where it is pulled. It turns to what it shows or acts on only while it stands |
| Having arrived | A plain wander pulled just hard enough to carry the animal off again | Its own wandering does not carry it off from where it has arrived |
| "The one it is facing" | Meant the one the actor itself faced | Means the one the noticed creature is facing, as section 2 of the vocabulary says. With no creature noticed, it is the one the actor faces |
| A count | One caller calling again was counted again | Each one is counted once for as long as any of the count is left: a count of callers is a quorum |
| A habit | Not credited once the animal had arrived | Credited on arriving too |
| A signal or a pose | Needed half strength, so a watcher that saw at 45 steps called at 22 | A call, a mark, a display or a pose is made as soon as its notice holds. An act of the body still needs the thing close |
| A hurried rhythm | Ran ahead and out of step again | Catches up to its next peak and no farther, so those that hurry each other fall into step |
| Catching | Rose a twentieth a beat, and whatever the brain said | Rises as fast as if the cause had been seen, and not while the mood is being calmed |
| Cover | Hid an animal only from beyond fifteen steps | One that keeps still in cover is seen only from five |
| Learning from others | Only by one looking at the victim at the instant of the bite | By any of its kind near enough to notice the commotion, whatever they were doing |
| Growing up | By the clock | A young one grows only as it is fed: hungry, it grows at a quarter of the pace |
| The edge of the world | A wanderer stayed pressed against it | It turns back |
| A scent | Led to the middle of all the marks in reach | Leads to the nearest of them |
| The movement sense | Could tell a female from another mover | Cannot tell what it is that moved |
| Whiskers | Did not feel buried food | Feel it within their reach |
| Giving | Food was handed to one that was full | It is kept |
| A display's name | "Hurt", "still" or "tired" as a name was read as a state | The name is read first |
| A life | 8,000 beats, less than half a year | 24,000, a year and a quarter, shorter for small bodies as before |

One word was added: **hungry, of another** ("a young one hungry"), so that a parent or a helper can feed the one that needs it. The vocabulary is 351 words in 70 families.

Tests changed: the wander dial's patch is in wide country, because an animal now turns back at the edge of the world; the small-size test runs on forty maps.

**After the third round: body 73 of 73, acts 56 of 56, moods 20 of 20, species 26 of 26, and every noticing word told apart. The library stands at 153 of 216.** Of the 63 that do not pass, 19 are merged into another entry, 21 are cut, and 23 wait for a rule that is named in the entry.

### The open findings from section 2

- **Pointing** is settled: followers that watch a dance which points reach the food, 3.8 of 4 against 1.2 when it does not point ("Pointing the way").
- **One breeder with helpers** passes its own test in a new setting (first round of 3.4, above), where the young are in danger at the feeding ground and the queen is mostly brood organ. Most of the societies built on it still fail; they go to the second round.
- **Tight and medium wandering** is settled: the dial has two settings, tight and wide, and medium is cut.
- **Mating each time** is settled by cutting the choice: mating once belongs to the one breeder of a home (first round of 3.4, above).
