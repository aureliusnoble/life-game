# Plan: full design first, then build

Draft 4, 16 November 2026. Adds where the project stands, the species sheet as a design area of its own, a mechanics pass before the balance pass, a UI pass on the screens, a table of progress, what the mockup stage of the look settled and what waits for the art pass, what is left of the design stage in order, and the build in detail.

## Where the project stands

| Stage | What it is | State on 4 December |
|---|---|---|
| 1. Design | Fifteen areas, each written down, tested for direction, answered and closed; mockups to react to | Thirteen areas are written and their questions answered. The look has had two rounds of independent review and is closed for the mockup stage, and the species sheet (area 13) is closed for it too, but for a check with a person who has not seen it. Left: the screens (area 14), then balance and the build plan (area 15) |
| 2. Mechanics pass | Every body part and every part of a brain shown to matter in play somewhere, and every complex behaviour the design promises written in the vocabulary and run (section 3) | **Done, 4 December.** All 41 body choices and all 351 words pass their tests. All 216 promised behaviours are written and run: 153 pass, and each of the other 63 is merged, cut or waits for a named rule. Record: `design/mechanics.md` |
| 3. UI pass | The screens reviewed over several rounds by independent reviewers, who comment and propose small changes and other layouts; each proposal is accepted or rejected (section 4) | Not started. It runs inside area 14, on the flows, the style system and each batch of key screens |
| 4. Balance pass | The whole design run through the balance tests in section 3, and its numbers set | Not started. It comes after the mechanics pass and the screens |
| 5. Build plan | Architecture, phases and tests, written against the finished design (area 15) | A performance note is drafted and its three questions are answered |
| 6. Build | Seven phases, the designers and a test tank first (section 9) | Not started |
| 7. First season | The group plays. Which options are used and how species die is recorded, and balance is run again on that | Not started |

Section 8 keeps a table of progress, step by step.

**What the mockup stage is for** (the owner, 16 November). The mockups exist to make sure that the systems later work depends on are in place and flexible enough. They are not the full design pass. Seasons, night, weather, every state on every body and every biome's full set of things come later, in the art pass during the build (section 7). What the reviews found is carried forward to that pass and is not lost.

## 1. Decisions made

| Question | Decision |
|---|---|
| Hosting | A small fixed-price server at roughly €6 to €10 a month is fine |
| The group | 5 to 20 friends. Empty places in the ecosystem are filled by preset species we make |
| Order of building | The designers come before the shared world |
| Overlap | A player can release a new species whenever they choose. Releasing retires the current one: its eggs stop hatching and its living members die of old age |
| Scope | Do the whole design now, as completely as possible, before building. This is the moment to find out which systems are not rich enough |
| The world | Much richer than one pond: several biomes, each with its own cycles, that respond to how species use them, recover after being overexploited, and offer niches for different bodies, life cycles and social organisation |
| Pet play | There must be Tamagotchi-like interaction with the species. A species goes through many generations, the old die, and it is extinct when the last one dies. So the special individual is a line, not one animal: the player names a founder, and when it dies the name and some of its memories pass to an heir among its descendants. The details are area 9's to settle |
| World shape | One connected map. Biomes sit side by side, creatures spread wherever they can live, and the borders between biomes are places in their own right |
| World size | Eight biomes in one river basin: Highlands, Woodland, Heath, Grassland, Lakeland, Marsh, Dunes and Tidal flats. Each is a region about ten phone screens across with several habitats in it; the basin is about 26 screens across and 20 tall. Animals gather at water, food and cover, with emptier ground between |
| Time | A day is about one real hour and a season about two real days |
| Boom and bust | Stays. A species that breeds without restraint can eat its biome bare and die out; managing resources is part of designing it |
| Score | Total life: the living weight of a species added up over every hour it lasts, which is biomass times longevity. Weight is counted as it is, so that a species that carries more life on the same food scores for it. A hunter's weight counts for more than a grazer's, because it takes several grazers to make one hunter. Longest-lived and highest peak are kept as records beside it |
| UI pass | The interface gets a pass of its own, like the look and the mechanics. Independent reviewers, each a fresh Fable 5.2 agent, comment over several rounds and propose both small changes and other layouts or design ideas. The main thread accepts or rejects each one and writes down why. Asked on 16 November |
| Mechanics pass | Before balance is set, every body part and every part of a brain has to have a meaningful effect on play. It need not be balanced, but it has to be worth choosing in some setting. And the complex behaviours the design promises have to be programmable with the mechanics that exist. Asked on 16 November |
| Balance | Testing that the options are viable, different from each other and free of dominant strategies is treated as the hardest part of designing the mechanics. It is finalised at the end of the design process, not area by area. Until then the lab is used to check direction and to catch broken tests |
| Fading | The same for every species of the same age, whatever state the species is in. Two days of grace, then a ramp slower than doubling that never stops, so that everything dies in the end. A better design lasts longer: few are expected past seven or eight days, and twenty is acceptable for a truly exceptional one |
| Generations | Many in a species' life, set by size: about 25 for a small species, 10 for a plain one, and six or more even for a large one |
| Breeding | Chosen per species: alone, in pairs, one breeder with helpers, both sexes in one, or splitting. Young forms with their own body are in the first version |
| Forms | A species is made of forms: each sex, life stage and caste has its own body and its own page of instincts under the same combined allowance. Each is a variation on one base. Forms must not be completely divergent, and the more one differs the more it costs |
| Unkind behaviour | All of it is allowed |
| Changing a living species | One mutation a day, picked from three offered at random, applied to the newly hatched |
| Friends' designs | Open to all once the species has ended |
| Explaining | Little text. The game shows what happened and does not explain why; events are classified so they can be shown on the map, in the recap and in the chronicle |
| Attaching | Creatures can attach to each other and come off again, with defences against it. Bodies joined for good into one animal are out |
| Presets | Twenty preset species, with no advantages, no fading and no score. Each living player species takes the place of one. They are respawned if they die out, need not be equally successful, and together should form a fluctuating but stable ecosystem |
| Dominance | A species' dominance is expected to be cyclical and to depend on which other species are around. The aim is a world that keeps turning over, not one where every design does equally well at every moment |
| Unlocks | Unlocks should push players to explore different ways of playing, not only reward more of the same |
| Feedback | The game records facts and never a cause. A few instruments are used the same way in the tank, the world, the recap and the end. Moments are recorded for the day's headline and each name-bearer's death. Each of the day's three mutations can be tried in the tank first. Of a friend's living species, only its outside is shown |
| Friends | A board for each world year and for all time, with titles that change hands. A keeper's nudge is noticed only by the keeper's own species. A visitor can stroke a friend's named one and give it a treat. An ended design can be taken as a starting point, marked "after" its source, and released only with the taker's own unlocks |
| View | The world is seen from above, and creatures turn to face where they are heading. A front-on close-up is used for tending, portraits and the card for one creature. Confirmed on 15 November after seeing both |
| Interface material | Scrapbook: torn slips, tape, pencil and rubber stamps |
| How the look is developed | Depth before breadth. One small thing is worked on until it looks like a beautifully crafted game, judged each round by an independent reviewer, before it is extended or made into a design language. On 16 November the owner called the study good enough for the mockup stage |
| Stage of the look | The paper study is a mockup. Its job was to prove the systems: the kit, the posture, states, acts, assets, places and weather. The full pass over every season, time of day, state and biome is part of the build |
| Every biome | Each biome gets the attention to detail the pond scene had, with its own assets, before the look is called done. Asked on 15 November. Six places are built in the study as proof that a place is a row: the pond, the dunes, the marsh, the highlands, the woodland and a lakeshore. Heath, grassland and the tidal flats wait for the art pass |
| Systems | Creatures, parts, states, acts, assets, places and weather are tables and rows, so that content can be added without new drawing code. Asked on 15 November |
| One species sheet, fitted both ways | The look must be able to draw every body part the rules have. The parts and choices must be shown clearly, and be flexible enough for a player to make creatures that look far beyond the presets. One definition of a species is read by the simulation, the drawing and the designer. This is area 13. Decided on 16 November |
| No types of creature | A player never selects a type. The editor shapes and paints one body, and has to be able to make the creatures in the mockups and many more. Lists are for parts, never for creatures; the mockups' creatures are examples made with the same choices. Tested by setting each of the study's sixteen beside the nearest the sheet can make (16 November) |
| The oldest phone | A mid-range phone from about five years ago is the floor the game has to run well on, unless someone in the group turns out to use an older one. It sets the budgets in `design/performance.md` section 4 (17 November) |
| Watching needs a connection | The world cannot be watched without a connection. The designers and the tank still work offline (17 November) |
| One wind for everyone | The wind and the small events (a gust, a falling leaf, a fish rising) come from the shared clock, so everyone looking at a place sees the same ones (17 November) |
| What a parent's death is for | Where a species is set so that a parent dies at breeding, the death feeds the brood: the young eat the mother, and the female eats the father and lays the more for it (17 November) |
| Remains | A dead creature is shown in stages, so that feeding on it can be seen. It keeps its eyes, as crosses |
| Interface | Handcrafted, cute and intuitive without losing depth. Depth is revealed a little at a time, and the game teaches itself through onboarding with callouts. Researched before it is designed |
| Working arrangement | Reviewed changes into the main branch |

## 2. How the design process runs

Each area below goes through the same four steps, and is not called done until it passes.

1. **Write it down** as a design document.
2. **Test it for direction.** Where the stand-in world can run it, a check that each piece does something and that nothing is broken. Where it is about people, a mockup to react to. Tuning waits for the balance pass at the end.
3. **Questions and answers** on the choices that are yours.
4. **Close it** against its own checklist, and list what is still open.

## 3. How mechanics and balance are tested

There are two passes, and they ask different things. The mechanics pass asks whether everything does something and whether what we promised can be built. The balance pass asks whether the numbers are fair. The first comes before the screens are designed, because it can remove, merge or add parts and words. The second comes last.

### The mechanics pass

Asked for on 16 November. It covers bodies, brains, life cycles and societies (areas 2, 3, 5 and 6), and it is run on the frozen lists: the species sheet for bodies (area 13) and the vocabulary for brains.

**First question: does every part matter?** "Part" means every option on the species sheet that costs budget, and every piece a brain is written from: each sense, act, mood, mood function, signal and setting in `design/neural-blocks.md`. Each has to pass four tests. None of them is about balance.

| Test | Passes when |
|---|---|
| It changes something | The same design with and without it differs in what happens: what it eats, what eats it, where it can live, how many it leaves |
| It is worth choosing somewhere | In at least one setting, a design with it does better than the same design without it, by more than the noise from map to map. A setting is a habitat, a season, a set of neighbours or a way of living |
| It is not another part under a second name | There is a setting where it and its nearest neighbour give different results |
| Its effect can be seen | A player watching the tank could tell that it did something |

A part that fails is reworked, merged with its neighbour, given the mechanic it lacks, or cut. The first lab runs already give a starting list of failures: the sting, camouflage, false eyes and egg size changed nothing in any habitat, and three of the four insides, eyes on stalks and paddles were never in a best design.

**Second question: can what we envisaged be programmed?** The design documents promise particular ways of living. Each one has to be written out in full in the vocabulary, on a body the species sheet allows, within the allowance a player has, and then run.

| Where they are listed | What |
|---|---|
| `design/neural-blocks.md`, sections 11 and 12 | The tested recipes and the behaviour atlas |
| `design/social.md`, section 5 | About thirty-five societies and what each is built from |
| `design/life-cycles.md`, section 7 | Ways of living through the year |
| `design/body.md`, section 12 | Builds this should allow |
| `design/presets.md`, section 3 | The twenty preset species |

| Test | Passes when |
|---|---|
| It can be written | The whole behaviour is a program in the existing words, with nothing left as "and then it somehow" |
| It fits | It is within the allowance for a brain, and small enough to read on a phone |
| It does what it says | Run in the stand-in, the behaviour is there to be seen and counted: the sentinel calls and the others hide, the hoard is filled and later eaten, the pack takes prey none of them could alone |
| It pays somewhere | In at least one setting it does better than the plain version of the same species |

Where a behaviour cannot be written, the pass records exactly what is missing, and the choice is to add the smallest mechanic that makes it possible or to stop promising it. `design/neural-blocks.md` section 13 already keeps a list of what the vocabulary cannot say.

**What it leaves behind.** A verdict for every part and every promised behaviour; the changes to the lists; and a library of the written behaviours. The library is used three more times: as tests the real simulation has to pass, as the preset species, and as examples for the game to teach from.

**What it does not do.** It sets no costs and tunes no numbers. A part can pass while being too strong or too weak, as long as there is somewhere it is the right choice.

### The balance pass

"Balanced" is broken into tests that can each pass or fail.

| Test | Passes when |
|---|---|
| Viable | Every option appears in at least one of the best designs somewhere |
| Not mandatory | No option appears in every winner |
| A real choice | Swapping it for another changes how a winner does in at least one habitat |
| Different winners | Each habitat's best design is best at home and worse away |
| Counters | Any winner can be beaten by some other design, when they share food or in another place |
| Skill shows | A searched design clearly beats a plain one, and a sensible hand-made one gets most of the way there |
| Lasting | A mixed world keeps several species going for a long time |
| Open | Whatever a settled world holds, some different design can establish itself in it |
| Turning over | As newcomers are added one after another, no design stays on top and the world does not collapse to one |

The last three matter most. Balance in the game moves: what does well depends on which other species are around and how they are doing. A world with no hunters fills with grazers, and that is an opening for a hunter. So the lab's main test, once it can search hunters as well as grazers, is to fill a world with the current winners, search for a newcomer that can get in, add it and repeat. The game should also show players where the openings are.

**The balance lab** (`design/checks/balancelab.js`) runs these.

- **Every choice is data.** Body options, behaviour kits and breeding rules are one list the lab combines under the budget. A new part or word is added once and is then tested everywhere. For bodies that list is the species sheet of area 13, so the lab, the drawing and the designer cannot drift apart.
- **A search plays the adversary.** In each habitat it breeds designs toward whatever does best there, as a player trying to break the game would. The earlier audits compared builds picked by hand, which is how they missed things.
- **A report gives verdicts:** who wins where on maps the search has not seen, how often each option is chosen, and whether winners hold their home against visitors.
- **A knockout test** changes one choice at a time in a winner, to show which choices matter and which make no difference.
- **The lab checks itself first:** that hunters are present for the whole run, that a blind design does badly, that removing hunters helps, and how much the same design varies from map to map. A difference smaller than that variation is not reported as a finding.
- **Results are kept** in `design/checks/balance/`, and the lab is re-run whenever a rule or a number changes, so a fix that breaks something else shows up.

**What a simulation cannot test** is whether any of it is fun, readable or satisfying. That is tested with people: mockups to react to in each area, a playable test tank with friends as the first thing built, and in the first season a record of which options get used and how species die.

**First run, 15 November, scored by head count.** Six habitat patches, about a hundred designs searched in each, grazers only. The lab's checks on itself pass. Scores run from 0 to about 2, and differences under about 0.15 are noise.

| Test | Result |
|---|---|
| Not mandatory | **Fails.** The smallest size and the fat-storing inside are in every winner. Any larger size costs 0.5 to 1.6. A large gut does as well as fat in two habitats; every other inside costs 0.3 to 1.0 |
| Viable | **Fails.** Never in a best design anywhere: every size but the smallest, the other three insides, the sting, eyes on stalks, paddles, and not laying when food is thin |
| A real choice | **Mixed.** Size, limbs and the inside matter in all six habitats; a nose and the response to threat in four; shape, eyes and shell in three. Sting, camouflage, false eyes and egg size changed nothing anywhere |
| Different winners | **Fails on land.** Each habitat's winner is the best or near it at home in five of six, but one design is as good as the best in five of the six habitats. Only water forces a different body |
| Counters | **Partly.** A winner holds its home against visiting winners in 24 of 30 pairings. Where two designs share one food, one usually starves the other out completely |
| Skill shows | **Yes.** Winners score about twice the plain design |
| Lasting | Not tested by the lab yet |

What it found:

- **Small wins everywhere, because a plant feeds a small animal as much as a large one.** Upkeep rises with size, so a large body needs about five and a half times the meals of a small one. With no hunters at all, in the meadow, small scored 1.74, plain 1.20 and large 0.56. A large body needs something only it can do: bigger bites, foods it alone can reach, or winning food from others.
- **Storing fat beats every other inside,** as the body audit suspected.
- **Spikes won everywhere at first, for a bad reason.** Test hunters bit spiked prey until they died, which left the habitat with no hunters for most of the run. With dead hunters replaced, spikes were in one winner of six. Hunters need a way to notice spikes and leave them alone, and a species that kills off its hunters is a question for the shared world.
- **The earlier build tables were wrong about what wins.** Their hunters starved about a quarter of the way through each run, because they gained nothing from a kill. Those tables show how hard each build is to catch early on, and say nothing about food or breeding. Large and armoured builds looked dominant there; large builds do worst here. The affected tables in `body.md`, `environment.md` and `world.md` now carry a correction.

**Second run, 15 November, scored by total life.** The same search, with the score you chose, counting weight two ways and then changing one body rule.

| Score | Sizes that win | Inside that wins | One design is near the best in |
|---|---|---|---|
| Head count (first run) | The smallest only | Fat storage, in every winner | 5 of 6 habitats |
| Total life, weight as it is | Large and largest only | A large gut, in 5 of 6 | 5 of 6 |
| Total life, weight counted by appetite | Plain, large and largest; never small | A large gut, in every winner | 4 of 6 |
| Total life, weight as it is, and every unit of weight costs the same to run | Plain and large; never the smallest or the largest | A large gut, in 4 of 6 | 4 of 6 |

- **How the score counts weight decides which body wins.** Count heads and the smallest wins. Count weight and the largest wins, because the same food carries more weight as fewer, larger animals.
- **Decided: weight is counted as it is.** Counting by appetite, or by food eaten, would be even-handed on size, but it would not reward a species for being efficient, and carrying more life on the same food is part of doing well. So the body rules, not the score, have to make both a swarm of small animals and a few large ones worth playing.
- **Why a swarm cannot win today.** In the stand-in a large body burns less food for each unit of weight, so the same food carries about 1.8 times the weight as a few of the largest animals as it does as many of the smallest. When every unit of weight costs the same to run, the largest size stops winning, and plain and large sizes share the habitats. The smallest still never wins: all three test hunters can eat it, and it breeds no faster than anything else.
- **Three failures do not depend on the score.** One inside wins everywhere, whichever it is. Small bodies have no place once heads are not counted. One design is near the best in most habitats.

Limits of the lab today:

- **Its hunters are a fixed cast, replaced when they die,** so nothing a design does to its hunters lasts. Spikes won everywhere while hunters could be killed off and nowhere once they were replaced. The truth is between the two, and needs hunters that are designs as well.
- **A run is 5,000 beats,** so the lasting half of total life is barely tested, and fading is not in it.
- **Food regrows at a fixed rate,** so holding back from laying cannot pay. The root-stock rule from the world design has to go in.
- **It searches grazers only,** against three fixed hunters, with four behaviour choices out of a vocabulary of about a hundred words.
- **It runs the six habitat patches,** not the eight biomes, and about a hundred designs a habitat is a thin search.

Two faults in the stand-in were found on 15 November while testing size (`design/body.md`, section 4): a plant was one meal for a body of any size, and the lab capped a species at 30 animals. Both have switches in the lab (`LEFTOVERS=1`, `CAP=90`), and neither is yet the default, so the runs above were made with the faults in.

Next for the lab: make those two fixes the default and re-run the search with the size rules from the body design; the root-stock food rule; hunter designs searched against the grazer winners and back again; many more behaviour choices; long runs of a mixed world for the "lasting" test; then the fixes to size, the inside, sting and camouflage, each re-run through it.

## 4. Design areas, in order

Earlier areas constrain later ones, so the order matters. The score, which is part of area 7, was settled first because every test depends on it. Art and the mockups in section 5 run alongside. A mechanics pass over areas 2, 3, 5 and 6 comes once area 13 has fixed the list of body parts, and before the screens. After area 14 comes a balance pass over the whole design. Both are set out in section 3. Only then comes the build plan. Section 8 gives what is left, in order.

| # | Area | Has to answer | Done when |
|---|---|---|---|
| 1 | **World** | Which biomes; what each one's ground, food and cycles are; how biomes respond to use and recover; how they connect; how a player sees it on a phone | Each biome has a different best build; an overexploited biome recovers; there is a map mockup |
| 2 | **Life cycles** | Eggs, growth, young forms, sexes, lifespans, death and what the dead become | At least four ways of living through a year each win somewhere |
| 3 | **Social organisation** | Loners, pairs, herds, packs, colonies with castes, territories | Each form can be built from the vocabulary and each pays in some biome |
| 4 | **Ecosystem balance** | Hunters and prey that persist together; the cast of preset species; how many player builds can coexist | A mixed world runs for a long time without collapsing to one species |
| 5 | **Bodies** | Fix shells, the inside and camouflage; audit the untested parts; set costs | No part is always right or always wrong. The mechanics pass is where this is shown, part by part |
| 6 | **Behaviour** | Fold in everything decided since draft 4: forms, home scent, For life, the additions from the social survey, attaching, and an extensive set of words for the world's events and directions. Audit the untested verbs and mood functions; check it can express areas 2 and 3 | Every word has passed its audit, and every promised behaviour has been written and run, in the mechanics pass |
| 7 | **Lifespan and scoring** | Fading, what counts as doing well, what happens at death, the rhythm of play across weeks | Lifespans land in 3 to 7 days in simulation, and skill moves them |
| 8 | **Player loops** | The first hour and how the game teaches itself; the daily visit; the design session; death and what follows; unlocks and puzzles, and how unlocks draw players toward ways of playing they have not tried; long-term goals | Each loop is written as a sequence of screens and has a reason to return |
| 9 | **Pet play** | The named line: who the heir is, and which memories pass down. What a player can do with the name-bearer and with others, where, and what comes back. Whether the name-bearer can be talked to (below) | A mockup that is pleasant to poke at for five minutes |
| 10 | **Feedback** | Recap, watching it think, the death view, the food web, records, and the classified events | For any outcome, the player can see what happened by looking, with little text |
| 11 | **Playing with friends** | Relationships between species, seeing each other's work, sharing, rankings | Friends have reasons to talk about it |
| 12 | **Look, sound and feel** | Paper lagoon across every biome; bodies that show acts and moods; an interface that feels handmade and stays readable; sound | For the mockup stage: the systems in section 7 are proven in the paper study. The rest is the art pass |
| 13 | **The species sheet** | One definition of a species that the rules, the drawing and the designer all read. Whether every part in the rules can be drawn and seen; whether the choices are wide enough to make creatures far beyond the presets; what the designer's steps are | The checks below pass, and someone who has not seen the body designer makes a creature they like on a phone in five minutes |
| 14 | **Screens** | Every screen and the paths between them; what is shown first and what is revealed later; onboarding with callouts | A click-through mockup of the whole game, tried by someone who has not seen it |
| 15 | **Build plan** | Architecture, phases, tests | Written against the finished design |

**Area 13: one species sheet, fitted both ways.** Added on 16 November. The comparison in `design/body.md` section 15 found that the body designer as written can make four of the sixteen creatures in the paper study, and that the kit draws things the rules have no place for. The owner's answer was that it cuts both ways: the look has to be able to show every body part that is designed, and the parts and choices have to be shown clearly and be flexible enough to make creatures that look far beyond the presets.

*The sheet.* A species is one piece of data. The simulation reads it for what the body can do and what it costs, the kit reads it to draw the body, and the designer's screens write it. A part cannot exist in one of the three and not in the others. It has three kinds of line:

| Kind | What is in it | Cost |
|---|---|---|
| Choices that mean something | Size, shape, the inside, coverings, senses, limbs and movers, weapons, things for carrying, giving and signalling, and how each form differs from the base | The budget |
| Choices that change only the look | The head and its size; the tail; how the body is cut; the curve of the spine and the resting pose; the face; the style of each covering; pattern; hues | Free |
| Never chosen | The steps of lightness between parts that touch; where the eyes sit; shadows; the gait that follows from the limbs; the posture every body shares | Worked out from the rest |

*The rules of fit.*

1. **Every part in the rules has an entry in the kit.** A part is not finished until it is drawn.
2. **Every entry in the kit belongs to a part in the rules, or is on the list of look-only choices.**
3. **Nothing is drawn that promises what the body cannot do.** Wings mean a mover; a club on a tail means a weapon.
4. **Every choice that means something can be seen.** It changes the outline, or a mark that is still there when the creature is a centimetre long, so a player can read a stranger's design by looking.
5. **Look-only choices are wide, and continuous where they can be:** sizes, lengths and where a part sits along the body are slid, not picked from three. This is where creatures that look nothing like the presets come from.
6. **Any combination draws.** No part hides another completely, eyes stay inside the outline, and parts that touch differ in lightness.
7. **Every body wears every state and bearing and does every act,** because states are rows of numbers for a posture every body has.
8. **A form is the base sheet and its differences,** so the forms of one species look like one family, and the more one differs the more it costs.

*What the area produces.*

- The sheet, written as one data file that the balance lab, the kit and the designer mockup all read.
- A table of cover in both directions: each part in the rules against its entry in the kit, and each entry in the kit against its part or its place among the look-only choices. The gaps known today are in `design/body.md` section 15: the designer has no head, tail, cut of body, curve, face or covering style, and the kit has wings, a body that moves without limbs, arms, a thing worn, a club of a tail and segments, which the rules do not.
- A decision on each of those six. Proposed, for the owner to confirm when the area is worked: wings are a mover for short bursts over land; a body wave is a mover that is slow on open ground and quick in water and reeds; arms are a grip; a club is a weapon at the rear; rounds are how a long body is cut and cost nothing; a thing worn is how camouflage for one ground is drawn, and found objects wait for a later version.
- The kit extended: whatever the rules have and the kit lacks is drawn, and the look-only choices become numbers a player can set.
- The body designer as a concept test on a phone, drawing with the kit itself, with a step for looks after the step for shape.
- `design/body.md` taken to draft 3 with all of this folded in.

*The checks.* Scripts in `design/checks/`, and people.

| Check | Passes when |
|---|---|
| Cover, both ways | No part is without a drawing, and no drawing is without a part or a place on the look-only list |
| The presets fit | All sixteen creatures in the study and all twenty preset species can be written as sheets |
| Seen | For every part that means something, the outline or a mark differs with and without it at one centimetre, by more than a set amount; no two parts are closer to each other than that |
| Any combination | Two hundred sheets made at random draw with no fault: nothing fully hidden, eyes inside, contrast between touching parts, limbs attached |
| Every state and act | The same random sheets wear all twelve states and eight bearings and walk, feed, drink, sleep and startle without breaking |
| Variety | An independent reviewer, shown a hundred random creatures at phone size, can tell any two apart, finds them appealing, and finds most of them unlike any preset |
| A person | Someone who has not seen it makes a creature they like in five minutes on a phone, and can say what each of its parts is for |

*When.* Next, before the screens, because the body designer is one of the two central screens, and before the balance pass, because the lab's list of choices has to be final before numbers are set.

**How the interface gets from mockups to release quality.** The mockups made so far are concept tests. Each answers whether an idea works at all, and none of them is an interface design. The first one, the behaviour editor, was judged on 15 November to work as a concept and to be nowhere near a finished interface. The interface itself is designed in stages, and each stage is reviewed before the next begins.

1. **Concepts.** Rough and interactive, one question each. This is where the mockups are now.
2. **Flows.** Every screen and the paths between them as plain wireframes at phone size, with real content, before any styling. The wireframes settle what each screen is for and what it says. They are not layouts to be dressed. The UI pass reads them for words and order.
3. **A style system.** The paper rulebook: type, colour, spacing, shapes, shadows, motion and sound, and every component drawn in every state it can be in. It goes through the UI pass.
4. **Key screens at full quality,** a few at a time, in several versions set side by side, each batch through the UI pass. This stage starts again from what each moment should feel like and do, with careful and deliberate thought about the design. It does not lean on the wireframes for layout.
5. **Tested on real phones** by two or three friends who have not seen it, then revised.
6. **Only then built** as the game's own components.

**The UI pass.** Asked for on 16 November. It is to the interface what the review rounds were to the look and the mechanics pass is to the rules: nothing about the interface is called done on the main thread's word alone.

- **Who.** Independent reviewers, each a fresh Fable 5.2 agent that has not seen how the screen was made. No other model is used. Each is given the screens at phone size, as pictures and as a page it can try, with one line on what each screen is for.
- **Several at once, each with a different eye:** someone opening the game for the first time; a thumb on a small phone; reading order, type and contrast; whether it feels handmade and is still easy to read; whether depth is revealed a little at a time; whether it is consistent with the other screens.
- **What each returns.**
  1. Comments, worst first, each tied to a place on a screen.
  2. Small changes, each specific enough to make without asking: what, where, and to what.
  3. Other ideas: at least two different layouts or designs for the screen's main problem, described well enough to build. These are wanted even when the screen is acceptable.
  4. A score for each screen against a beautiful shipped game, where 5 is a competent prototype.
- **What the main thread does.** Every proposal is accepted, rejected or tried side by side, and the choice is written in a table with its reason. An accepted alternative is built as a second version beside the first, and the next round judges both. A reviewer is told what was rejected before and why, so it is not proposed again without a new argument.
- **Rounds.** At least three for each group of screens. It stops when two rounds running bring no serious comment and every screen scores 7 or more, or when the reviewers agree on a ceiling and name what would raise it.
- **When.** On the flows, for words and order only. On the style system. On each batch of key screens. On the click-through as a whole. Again in the build, on the real components, in phases 3 and 5.
- **Records.** Each report is kept in `design/reviews/` with the round's table of what was accepted and rejected.
- **What it cannot judge.** Reviewers see pictures and a page in a desktop browser at phone size. How it feels in the hand is for the friends who try it on real phones, which stays a separate step.

**Scoped for area 8: unlocks that widen play.** Ideas to design, not decisions.

- **Kits by way of life.** Parts and words come in small sets that suggest a style, such as a stalker's set, a swarm's set or a water set, so that an unlock is an invitation to try something.
- **Earned by doing something new.** A first hunter, a first species to winter in the Highlands or a first colony unlocks what the next step in that direction needs. Repeating the same design unlocks nothing more.
- **Pointed at the world's openings.** When a biome has no hunters or a food is going uneaten, the next offer leans that way.
- **Variety, not power,** as already decided: the budget stays fixed.

**Scoped for area 9: talking with your creature.** An idea to design. The player taps a few buttons to talk to the name-bearer, and it answers in character. Four things about it are decided: the interactions are a fixed set, the model cannot change the game, the two kinds of memory are kept apart, and memories are stored with the species.

- **What it draws on:** a personality that follows from the species' design, its mood and needs now, and memories: its own, its line's, and what others of its kind have been through.
- **What it is for:** affection, and finding out what happened in the world and what is troubling the species. The player can ask it to do things or give it things, and it may agree or refuse.
- **The model cannot change the game.** The simulation decides whether the creature agrees, from its real moods and instincts, and applies any effect itself. The model only puts the outcome into words, so talking cannot be used to cheat and the model cannot be talked into anything.
- **A fixed set of interactions, not open typing:** a short list of things to say, ask, request and give. It is cheaper and safer, and it suits a phone.
- **Two memories, kept apart.** Species memory is the record of game events and states: what happened to the line and its kind, written only by the simulation. Conversation memory is what the player and the creature have said to each other. The model can read both and add only to the second.
- **Where memories live:** on the server, with the species. How much is kept, what is forgotten and what an heir receives are still to design.
- **How it would run:** a small model on the game's own server is not practical. A server at this price has no graphics card, and a model small enough to run on its processor would be slow, would compete with the simulation, and would write poorly. A cheap hosted model with a daily limit for each player is practical: each reply is short and built from a few facts. The provider, the price and the speed are to be checked when it is designed.
- **It must be optional:** nothing in the game depends on it.
- **Five talks a day for each player** (decided), shown as pips beside the Talk button and refilled overnight.
- **Running out is shown in the game's own language, never as a limit or a credit** (decided): the named one has said what it has to say for today. It still answers a stroke or food with sounds and poses, the Talk button shows it settling down, and it turns back to its own life. The same thing happens if the service is down. Its place in the simulation is untouched, because the model cannot change the game.
- **Every call is the same bounded size,** so the cost has a ceiling: the standing instructions, the species' personality sheet, the last twenty or so events from the species memory, the named line's memories, its state now, and the last few exchanges. About 2,500 tokens in and a reply of a sentence or two, allowed up to 300 tokens out, with the model's extra reasoning turned off.

**The most it can cost.** Twenty players, each using all five talks every day, is 100 calls a day. With one more call a day for each player to shorten their conversation memory, and a personality sheet for each new species, that is about 125 calls a day, or 3,750 a month.

| Model | Price for each million tokens, in and out | Each call | A month at the maximum |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 and $0.50 | $0.0004 | About $1.50 |
| Gemini 2.5 Flash | $0.30 and $2.50 | $0.0015 | About $5.60 |
| Gemini 3.8 Flash | $0.75 and $3.75 until the end of 2026, then $1.50 and $7.50 | $0.003, then $0.006 | About $11, then $22.50 |
| Claude Sonnet 5.5, for comparison | $2 and $10 | $0.008 | About $30 |

- **Sources:** Claude prices are Anthropic's list as of 3 November 2026. Gemini prices are from a search summary of Google's pricing page on 15 November, not from the page itself.
- **Twenty talks a day each,** four times the proposal, would be about $5 a month on the cheapest model.
- **Two guards on the bill:** the server counts talks for each player and refuses the call past the limit, and the provider account carries a monthly spending limit, so that a fault cannot run it up.
- **Not measured:** how quickly a reply comes back, and whether the smallest model writes well enough in a creature's voice. Both need a trial before this is built.

## 5. Mockups still to make

Each is something to react to on a phone, and each belongs to one or more of the areas above.

| Mockup | Covers | Areas |
|---|---|---|
| Behaviour editor with "watch it think" | Building instincts, moods and signals, and seeing which urges are pulling. The core of the game, and the one piece the research found no precedent for. First pass made: `design/mockups/watch-it-think.html` | 6, 10 |
| Body designer | The species sheet in use: parts, placement, looks and the budget, drawn with the kit from the paper study. The next mockup to make | 5, 13 |
| Home screen and daily visit | The founder, the recap, pet play. Wireframes made: `design/mockups/loop-wireframes.html` | 8, 9 |
| Creature inspector | What a creature is doing and why. Concept test made: `design/mockups/creature-card.html` | 10 |
| The recap and its instruments | Reading what happened from a record. Concept test made: `design/mockups/since-yesterday.html` | 10 |
| World views | Basin, biome and close-up; where each species lives; where the openings are. Concept test made: `design/mockups/world-views.html` | 1, 10 |
| Death and history | The shape of a species' life, what ended it, what carries over. Wireframes made, in `design/mockups/loop-wireframes.html` | 7, 10 |
| First hour | The guided first build, with callouts. Wireframes made, in the same file | 8, 14 |
| Friends and records | Seeing and comparing each other's species. Concept test made: `design/mockups/basin-ages.html` | 11 |
| Look | Each biome in the Paper lagoon direction, a creature in every mood, the interface style. Studies made: `design/mockups/eight-places.html`, `design/mockups/body-language.html`, `design/mockups/interface-materials.html`. The depth study is `design/mockups/paper-study.html`, with six places, seventeen creatures, twelve states, eight bearings, remains, eggs, sixteen assets and four events | 12 |
| Click-through | Every screen joined up, tried by someone who has not seen it | 14 |

## 6. What exists already

| Area | Document | State |
|---|---|---|
| Behaviour | `design/neural-blocks.md` (draft 5) | Vocabulary written, with everything decided in the life-cycle and social designs folded in and the world's words worked out in full. Draft 4's verbs were audited; ten verbs, most functions and all of draft 5's additions are untested |
| Bodies | `design/body.md` (draft 2) | Reworked on paper: a body for each form, size as the tempo of a life, an inside where each organ answers a different problem, shells and spikes with real costs, camouflage matched to one ground, and grips against skins. Thirteen parts tested in draft 1; the reworks and about twenty parts are untested, and costs wait for the balance pass. Section 15 compares the designer with the creature kit: it can make four of the kit's sixteen. Area 13 closes that gap in both directions |
| World | `design/world.md` (draft 3), on top of `design/environment.md` | Eight biomes in one river basin, accepted, with a map mockup. Tested only as single habitat patches: an overused patch recovers, a species can be designed to manage its food, and patches have different casts. Nothing has been run at biome scale |
| Balance | `design/checks/balancelab.js`, section 3 above | Two runs done. Which body wins depends on how the score counts weight; one inside wins everywhere under every score; one design is near the best in most habitats |
| Interface | `reports/Handcrafted game UI and onboarding.md` | Researched from search summaries only; not yet designed |
| Preset species | `design/presets.md` (draft 1) | Twenty presets, one stepping aside for each living player species, with no advantages and no fading. The cast is accepted: ten foragers and farmers, seven hunters, two scavengers and one that lives off the others, chosen to show as wide a range of viable designs as possible, each spawned in one biome and free to spread, and none depending on a particular other species. In the stand-in, hunters and their prey do not last together by any means tried; only respawning keeps hunters present |
| Life cycles | `design/life-cycles.md` (draft 2) | Generations, stages, ways of breeding, life-history choices and the named line. Its four questions are answered |
| Social organisation | `design/social.md` (draft 3) | Building blocks for societies, about 35 societies and what each is built from, forms, a wider survey with the additions it led to, and attaching and letting go. Decided in outline. Two direction checks run: a sentinel by signal cuts losses and costs meals; hostile homes space themselves out but do not protect the food. Four checks wait on forms and on the body rework |
| Lifespan and score | `design/lifespan.md` (draft 2) | Decided: two days of grace and a ramp slower than doubling; release whenever the player chooses, retiring the old species; what a player keeps, including a chronicle. A steady climb is proposed for the ramp. Fading acts on the cost of living and on hatching alike |
| Pet play | `design/pet-play.md` (draft 2) | The named one and its character, the line and what an heir receives, tending, nudging and talking. Its questions are answered: nudges unlimited, only the line named, an heir that is young and meets its keeper as a stranger. A concept test of tending is in `design/mockups/tending.html` |
| Feedback | `design/feedback.md` (draft 2) | Five steps from an outcome to a change, what the simulation records, eleven instruments used the same way everywhere, the recap, and what is shown of other players' species. A paper check of twenty outcomes added two records. Its four questions are answered. A concept test is in `design/mockups/since-yesterday.html` |
| Playing with friends | `design/friends.md` (draft 2) | Relationships between two species, measured and named; alliances as instincts; what is open of a living and an ended species; a board for each world year and for all time; titles and firsts; the basin's shared history; postcards; joining and leaving. Its four questions are answered. A concept test is in `design/mockups/basin-ages.html` |
| Player loops | `design/loops.md` (draft 1), with keeper actions in `design/world-and-loop.md` | The first hour, the daily visit, the design session and the end, each written as a flow of screens; unlocks as kits; a classification of events. Its four questions are answered. The first hour and the daily visit are wireframed |
| Look, sound and feel | `design/look.md` (draft 3), on top of `design/art-direction.md` | The paper rulebook; three distances; how a body shows what it is doing, how it is and what it feels, with eight bearings for player-made moods; the eight places in paper; the interface's direction; sound; what it costs to draw. Three studies drawn in code, with creatures seen from above. Bearings, voices, quiet deaths and the scrapbook interface are decided. The world and the creatures were judged not yet good enough, so one scene was worked on in depth in `design/mockups/paper-study.html`. It has had two rounds of independent review, whose reports are in `design/reviews/`; no subject reached 8 out of 10, and the reviewers put the ceiling for paper drawn in code near 8. What was changed after the second round has not been reviewed. Closed for the mockup stage on 16 November; section 7 lists what it settled and what waits |
| Species sheet | None yet | Area 13. The kit's rows in the paper study and the lab's list of choices are its two halves, not yet one file |
| Technology | `reports/Creature sim game design exploration.md` | A recommended stack, unmeasured |
| Performance | `design/performance.md` (draft 1) | What runs on the server and what on the phone; what crosses the connection; a stand-in measurement of the simulation's cost (3,000 creatures at four steps a second take a third of a percent of one processor); and where a frame's time goes in the paper study (86% is live blurred shadows), with what the game would do instead. Proposed, not decided |

## 7. The look: what the mockup stage settled, and what waits for the art pass

**Settled as systems.** Each is a table or a row in `design/mockups/paper-study.html`, with its rules in `design/look.md` sections 17 to 20. The build turns these into the game's own code; it does not redesign them.

| System | What is proven | A new one is |
|---|---|---|
| The paper | One light, five heights, one tone of shadow, lit and shaded edges, recesses cut down in steps | — |
| A creature | Seventeen creatures drawn from one kit: bodies in one piece or in rounds, or round with no front; six tables of parts; lightness set by the kit; eyes placed by ratio | A row of choices |
| A part | Limbs, tails, heads, things on the head, coverings, things worn | One entry in its table |
| How it is, and how it feels | Twelve states and eight bearings, each a row of numbers for a posture every body has; hot, cold and ill as pieces beside the creature; one state fading into the next | A row |
| What it does | Walking on planted paws, feeding, drinking, sleeping and waking, startling, looking; legs of two bones; a body in rounds that follows its own head | Targets for the posture over time, and what the world does in answer |
| Remains and eggs | Five stages from fresh to flowers, with bone made from a body's own parts and crosses for eyes; clutches, nests, hatching | — |
| An asset | A recipe and a guide with numbers; sixteen cells on the asset sheet | Pieces, a height, three outlines, a rule of placement |
| A place | Six built by the same rules of composition: the pond, the dunes, the marsh, the highlands, the woodland and a lakeshore. Each has a creature that walks, feeds, drinks and sleeps in it, a food that keeps its bites, something that answers the creature, and something worth stopping for | A row: its wind, its ground, what lies under a creature and what stands over it, and where a creature goes |
| Weather and time | Rain, winter, fire and night, as one change to the ground, the light and the air | A row |
| Wind and clocks | One wind for everything; a period of its own for each kind of thing; gusts | — |
| What it costs | Where a frame's time goes, and what the game would do instead (`design/performance.md`) | — |

**Waiting for the art pass, on purpose.** None of this is needed to prove a system, and all of it is needed before the game is called finished. Where each falls in the build is in section 9.

| What | Why it can wait |
|---|---|
| Heath, grassland and the tidal flats as places; the borders between biomes; the rest of each biome's ten screens | A place is a row. The inventory of what each needs is in `design/assets.md` |
| Each biome in each season; day, dusk and night in each; rain, snow, fire, flood and tide as things that happen | Weather is a row, proven in four sketches |
| Every state and bearing on every kind of body, readable at a centimetre | States are rows. The second review scored them 3.5 out of 10 at that size, and this is the largest known weakness |
| Every act on every kind of limb: swimming, digging, flying, climbing, carrying, fighting, courting, hatching, feeding on remains, calling | An act is targets for the shared posture |
| Young, old, each sex and each caste of one species | Forms are a base and its differences (area 13) |
| The front-on close view for tending, portraits and the card | Decided as a view; one concept test exists |
| The basin and the biome as seen from far off | `design/performance.md` proposes three ways of drawing for three distances |
| Sound | Direction only, in `design/look.md` section 10 |
| Going past the ceiling of paper drawn in code | Needs scanned paper and photographed edges; to be decided when the art pass begins |
| A third independent review | What changed after the second round is unreviewed. The art pass starts with one |

**Carried forward from the reviews,** to be held to in the art pass: a creature's state must read at a centimetre; nothing is under 10 units; one signature form to a biome; three clusters and half the screen quiet; a planted paw never moves; nothing is switched and nothing fades; an act leaves the world changed; no two kinds of thing share a clock.

## 8. What is left of the design stage, in order

1. **The species sheet (area 13).**
   1. Write the sheet as one data file, in its three kinds of line.
   2. Make the table of cover in both directions and list every gap.
   3. Settle the six parts that need a meaning, and the three questions in `design/body.md` section 15.
   4. Extend the kit: draw what the rules have and the kit lacks; turn the look-only choices into numbers.
   5. Build the body designer as a concept test on a phone, drawing with the kit.
   6. Run the checks: cover, the presets, seen, any combination, every state and act, variety, and a person.
   7. Take `design/body.md` to draft 3 and give the balance lab the same list.
2. **The rig made ready,** since both passes run on it: the two fixes to the stand-in made the default; the root-stock rule for food; hunters that are designs and not a fixed cast; the brain's whole vocabulary open to the lab, not four choices; forms; long runs of a mixed world.
3. **The mechanics pass** (section 3).
   1. Every body part through its four tests, starting with the ones already known to do nothing and the twenty or so never tested.
   2. Every part of a brain through the same four: the ten untested verbs, most mood functions, and what draft 5 added.
   3. Every promised behaviour written in full and run: the recipes and the atlas, the societies, the ways of living through the year, the builds, the presets. The four social checks that waited on forms are among these.
   4. For each failure: rework, merge, add the missing mechanic, or cut. The species sheet and the vocabulary are changed to match and the affected tests run again.
   5. The library of written behaviours kept, with a verdict for each part.
4. **Screens (area 14),** in the stages already set out in section 4:
   1. The concept tests still missing: the creature inspector and the views of the world. The body designer comes from area 13.
   2. Flows: every screen and the paths between them, as plain wireframes with real content. The research on interfaces is checked at its sources first, since it was made from search summaries only. UI pass on words and order.
   3. The scrapbook style system: type, colour, spacing, shapes, motion, and every component in every state. UI pass.
   4. Key screens at full quality, a few at a time, in several versions side by side, starting from what each moment should feel like. UI pass on each batch, at least three rounds.
   5. Tried on real phones by two or three friends who have not seen it.
   6. The click-through of the whole game. UI pass on the whole.
5. **The three questions on performance answered** (`design/performance.md`, section 6): the oldest phone to support; whether the world may need a connection; whether wind and small events are shared.
6. **The balance pass** over the whole design, by the balance tests in section 3, on lists the mechanics pass has already cleared of dead parts: size and the inside; hunters and prey that last together; a cast of presets that fluctuates and holds; lifespans of three to seven days that skill moves; then costs.
7. **The build plan (area 15),** written against the finished design.

### Progress

Kept up to date as work is done. A step is marked done only when its own checks pass.

| Step | State | Notes |
|---|---|---|
| 1.1 The sheet as one data file | Done, 16 November | `design/sheet/sheet.js`: 86 choices, 41 that mean something and 45 that are looks (three were added by the reviews and fourteen to widen the editor's reach, step 1.8). It checks a sheet, makes one at random, and turns one into the row the kit draws |
| 1.2 Cover in both directions | Done, 16 November | `node design/checks/sheetaudit.js cover` passes: the sheet names 99 kit entries, the kit has 99, and none is left over on either side. Spit, shock, warning colours and mimicry are left off the sheet on purpose |
| 1.3 The six parts and the three questions | Done as working answers, 16 November | Written in `design/body.md` sections 15 and 16 and built into the sheet. They stand unless the owner says otherwise, and each new part still has to pass the mechanics pass |
| 1.4 The kit extended | Done, 16 November | About thirty new entries in the kit's tables. All 69 options of choices that mean something change what is seen at a centimetre |
| 1.5 The body designer on a phone | Built and published, 16 November | `design/mockups/body-designer.html`, built by `node design/sheet/make.js`. A concept test, not an interface design. It does not edit a second form |
| 1.6 The checks | Done, 16 November, but for the check with a person | Cover, the presets, seen, any combination and every state pass. Two rounds of independent review, with what was accepted and rejected, are in `design/reviews/sheet-*.md`. The blind quiz of what each part is went from 59 of 63 to 60 of 62, with more answers given confidently. Variety, appeal and craft went from 6, 4 and 5 to 7, 5 and 6; the reviewer's verdict is still half met: wide enough, not yet clear enough when many parts share a small body. That finish is listed for the art pass in `design/look.md` section 21. The check with a person who has not seen the designer needs a person |
| 1.7 `design/body.md` draft 3, and the lab on the same list | Done, 16 November | Section 16 of the body design. The lab now checks its body choices against the sheet: all 13 are on it, and 25 of the sheet's 41 are not modelled by the lab yet |
| 1.8 No types: the editor's reach | Done for the mockup stage, 16 November | The owner's rule: a player never selects a type; the editor must make the mockups' creatures and many more. `sheetaudit.js faithful` and `fit` set each of the study's sixteen beside the nearest the sheet can make. Fourteen choices of looks were added (paint by part, any colour, limb pairs sized apart, smaller bodies, head set, wing breadth and others): by eye thirteen of sixteen are now the same creature. Seventeen choices are still lists of styles; turning them into shapes the player pulls about is for the screens and the art pass. `design/body.md` section 16 |
| 2.1 The vocabulary as one data file | Done, 16 November | `design/sheet/vocab.js`: 350 words in 71 families, taken from `design/neural-blocks.md` draft 5 |
| 2.2 One rig, and a count of what it models | Done, 16 November | `design/checks/rig.js` and `node design/checks/mechaudit.js cover`. At the start the stand-in modelled 16 of 41 body choices and 85 of 350 words |
| 2.3 A mechanic in the rig for each of the 25 body choices it lacks | Done, 16 November | `design/checks/rig/body.js` turns a sheet into 72 numbers. `mechaudit.js wired` checks that every choice changes a number and every number is read |
| 2.4 A mechanic in the rig for each family of words it lacks | Done, 16 November | `design/checks/rig/senses.js` and `mind.js`: all 350 words have a rule, and `mechaudit.js handles` checks each by program. A rule existing is not the same as it mattering: that is step 3 |
| 2.5 The two fixes made the default; the root-stock rule for food | Done, 16 November | In the rig a plant is eaten in bites, so a large body needs more of them, and nothing caps a species' numbers. A patch of food eaten to nothing comes back slowly and one left some growth comes back fast |
| 2.6 Hunters that are designs; forms; long runs of a mixed world | Done, 16 November | Every species in the rig is a sheet and a brain. Forms have their own bodies. `mechaudit.js long` runs grazers and hunters for two seasons: both were alive at the end (63 and 14), which the older stand-in never managed, though nothing is balanced yet |
| 3.1 Every body choice through its four tests | Done, 16 November | `design/mechanics.md` section 1 and `node design/checks/mechaudit.js body`: 73 tests on all 41 choices pass. Seventeen findings changed the stand-in's rules, among them taper (which only ever cost), the brood organ (which did nothing) and poses (which nobody could see). They are listed there and have still to be carried into `design/body.md` |
| 3.2 Every word through its four tests, family by family | Done, 16 November, with findings open for 3.4 | `design/mechanics.md` section 2. Noticing words: each told apart from its neighbours (`mechaudit.js words`). Acting words: 55 of 57 pass the four tests (`mechaudit.js acts`); tight and medium wandering cannot be told apart and wait for a decision in 3.4. Moods and their ten functions: all pass (`mechaudit.js moods`). Every word has now been through its tests. Four findings are open and wait for step 3.4: tight and medium wandering, pointing, one breeder with helpers, and mating each time. |
| 3.3 Every promised behaviour written in full and run | Done, 28 November: 216 written, 85 pass | Every behaviour in the recipes, the atlas, the societies, the ways through the year, the builds and the twenty presets is kept in the documents' own notation in `design/checks/mech/library/` and run (`mechaudit.js library`). All fit the cap and all but three can be said. 66 do not do what they say and 62 do not pay. The verdict for each is in `design/checks/mech/library-results/verdicts.md`; what 3.4 has to settle is listed in `design/mechanics.md` section 3: gaps in the notation, faults in the stand-in, rules of the world that keep helping from paying, and missing words. |
| 3.4 Failures reworked, merged, given a mechanic or cut; lists changed to match | Done, 4 December | Three rounds, recorded in `design/mechanics.md` section 3. First, the main thread put right the notation reader and about thirty rules of the stand-in. Second, six agents settled every behaviour that still failed: 48 given a fair setting, 24 with a corrected recipe, 19 merged, 21 cut, 24 waiting for a named rule. Third, the main thread fixed the rules those reports found at fault. The five suites pass and the library stands at 153 of 216, with no failure left unsettled. The vocabulary is 351 words (five added, four cut). Changes are carried into `design/body.md` section 17, `design/neural-blocks.md` section 21 (and its atlas rows are marked), `design/social.md`, `design/presets.md` and the species sheet. |
| 3.5 The library of written behaviours, with a verdict for each part and word | Done, 4 December | `design/mechanics.md` opens with what is kept and how to run it again: a verdict for each body choice (section 1) and each word (section 2), written from the suites' results by `design/checks/mech/record.js`; every behaviour in `design/checks/mech/library/`; and a verdict for each in `design/checks/mech/library-results/verdicts.md`. |
| 4 Screens, with the UI pass | Begun, 4 December | 4.1 done: the two concept tests that were missing, the creature card and the views of the world, are made and published, and what they changed is in `design/screens.md` section 8. 4.2: `design/screens.md`, draft 1, lists forty-two screens in four places (World, Species, Bench, Friends), the four loops as paths through them, what is shown first, and the words of the first hour; the interface research was checked at its sources (eleven of fourteen claims opened, all hold, three with corrections). Next: the flows as plain frames at phone size for the UI pass on words and order. |
| 5 The performance questions | Done, 17 November | The owner agreed all three: a mid-range phone from about five years ago as the floor, no watching without a connection, and one wind for everyone. Recorded in section 1 and in `design/performance.md` section 6 |
| 6 The balance pass | Not started | |
| 7 The build plan | Not started | |

## 9. Building, once the design is closed

The order from draft 1 stands, with the designers first. The technology is the one the exploration report recommended and nobody has yet measured: one process on a small server that runs the world, sends updates and keeps a small database; a web client that can be put on a phone's home screen; and one simulation, written once and used by the server, the test tank and the balance lab.

**Three things every phase rests on.**

- **One simulation.** It is exact and repeatable, so the same design behaves in the tank as in the world, and the lab's tests are the game's tests.
- **One species sheet** (area 13), read by the simulation, the drawing and the designer.
- **Checks that cannot be weakened.** The audits in `design/checks/` and the library of behaviours from the mechanics pass become the simulation's tests. The look is checked from screenshots by a reviewer who did not make it, as in the paper study. Things only people can judge are tried with friends at the end of phases 3, 5 and 7.

| Phase | What is built | What it is tested by | It is done when |
|---|---|---|---|
| 1. Foundations | The project's layout; the species sheet as data that is checked when read; repeatable arithmetic and chance; the test and screenshot rigs; putting a version on the server; backups | The rigs run on every change | An empty world ticks on the server, a phone connects to it, and every check runs by itself |
| 2. The simulation | The basin and its habitats; food and how it recovers; bodies from sheets, with their costs; the behaviour words and the small machine that runs them; life cycles, breeding and forms; societies; hunting, remains and scavenging; seasons, day and night and weather as rules; fading and the score; the record of what happened | The audits as tests; the library of written behaviours from the mechanics pass, each of which has to run again; the balance lab run on it; its cost measured with 3,000 creatures on the real server | The mechanics pass holds on the real simulation: every part still matters somewhere and every promised behaviour still works. The balance tests pass, hunters and their prey last together or the design is changed, and the cost is known |
| 3. The designers and a test tank | The kit as the game's own drawing code: a species' pictures made from its sheet on the phone, the posture, states and acts. The body designer and the behaviour editor with "watch it think". The tank, running the same simulation. The first of the scrapbook components. The first hour. One place close up | Measured on two phones, one of them old: a place with 150 creatures, a close view with twenty, the time to make a species' pictures. The UI pass on the real designers. Tried with friends | A friend who has not seen it designs a species and watches it live in the tank without help, and one of them builds a behaviour from the library, given only what it should do |
| 4. The shared world | The world running all day on the server; updates for whatever is in view; the three distances; the twenty presets, each stepping aside for a player's species; release and retiring; the day's mutation; the score and the boards | A world of presets alone run for a week of its own time; the data a visit uses | The world fluctuates and holds for a week, and a player's species can enter it |
| 5. The daily loop and pet play | The recap and its instruments; the named line and its heirs; tending in the close view; nudges; talking, within its limits; visiting, postcards, the chronicle and titles; death and history; unlocks as kits | The UI pass on the real screens; tried with friends over a week | A visit takes five to fifteen minutes and gives a reason to come back |
| 6. The art pass | Everything in section 7's second table, and sound | Independent review each round, as in the study, until every subject passes | Each biome, season, state and act has been through review, and the game runs within its budget on the oldest phone |
| 7. A first season | The group plays | What is used, what is never used, and how species die, recorded; the balance tests run again on that | The list of changes for a second season |

**The art pass is not one block at the end.** It begins with a third review of the study and runs beside phases 3 to 5, each taking what it needs: the creature kit, states and acts with phase 3; the remaining biomes, the far views, seasons and weather with phase 4; the close view with phase 5. Phase 6 is where what is left is finished and the whole is judged together.

**What the paper study hands to the build.**

| From the study | Goes to |
|---|---|
| The kit and its part tables, the posture, the rows of states and bearings | Phase 3, as the drawing code, after area 13 has made the sheet its input |
| The acts and their rules of motion | Phase 3. The server sends what a creature is doing; the phone draws how |
| Places as rows, the rules of composition, the asset recipe | Phase 4 for the grounds, the art pass for the rest |
| Weather and time as rows | Phase 2 for the rules, phase 4 and the art pass for the look |
| The measurements of cost | Phase 3, where shadows become stored layers and creatures stored pictures |

## 10. Risks carried into the design

| Risk | Where it is dealt with |
|---|---|
| Hunters and prey cannot both persist, so a player's hunter species may be unable to last | Area 4 found no fix in the stand-in. To be tested first when the real simulation exists, in phase 2; respawning covers presets only |
| A part or a word does nothing, or is never worth choosing | The mechanics pass, part by part, before any number is tuned |
| A behaviour the design promises cannot be built from the vocabulary, or only by us and not by a player on a phone | The mechanics pass writes each one out in full; phase 3 has a friend build one |
| One build wins everywhere | Areas 1, 4 and 5, then the balance pass |
| Friends cannot build behaviours on a phone | Area 8 mockups, then phase 3 |
| The interface is judged only by whoever made it | The UI pass: independent reviewers over several rounds, with every proposal answered |
| A player makes a body the kit cannot draw, or one that looks like every other | Area 13: the checks on random sheets and on variety |
| A part looks as if it does something it does not, or does something that cannot be seen | Area 13: the rules of fit |
| A rich world is too much for a small server or a phone | Area 1 sets the size; measured in phases 2 and 3 |
| States cannot be read when a creature is small | Known from the second review. The art pass, with the rule that a state must read at a centimetre |
| Paper drawn in code stops short of beautiful | The reviewers put its ceiling near 8 out of 10. Scanned paper and photographed edges are decided at the start of the art pass |
| A test is broken and its result is taken as a finding | The balance lab checks itself before each run (section 3) |
| The design grows without end | Each area has a "done when", and area 15 does not start until the others are closed. The mockup stage proves systems and stops |
