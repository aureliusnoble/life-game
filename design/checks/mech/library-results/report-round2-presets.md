# Report, second round: the twenty presets

Kept as the agent handed it back, 28 November, for step 3.4.

STEP 3.4, SECOND ROUND, PRESETS. File: /home/user/life-game/design/checks/mech/library/presets.js

PASS NOW: 20 of 20 (16 when I began). Instincts 254 before, 232 after. Moods 19 before, 15 after. The rig change you named is carried: `mating: 'once and lay for life'` is gone from Nubbins and Fidgets.

| Preset | Inst. before → after | Moods | Verdict | Count (plainer) | Settled |
|---|---|---|---|---|---|
| Nubbins | 16 → 15 | 1 | ok | 69 (6.7) | |
| Lollops | 10 → 10 | 1 | ok | 5.2 of 6 (0) | |
| Frizzles | 13 → 13 | 1 | ok | 108 (0.7) | |
| Glimps | 15 → 14 | 3 | ok | 35.4 (10.6) | |
| Scrumps | 18 → 17 | 2 | ok | 6.0 winter bites (0) | |
| Sippets | 9 → 8 | 0 | ok | 7.1 (0) | |
| Pipkins | 17 → 17 | 1 | ok | 63.5 bites (10.5) | |
| Splodges | 11 → 11 | 1 | ok | 37.9 (0.8) | |
| Blibs | 6 → 6 | 0 | ok | 24.6 (2.7) | |
| Hobbins | 17 → 16 | 3 | ok | 10.4 (0) | reworked |
| Yips | 15 → 12 | 2 → 1 | ok | 3.0 of 3 (0) | |
| Gawps | 8 → 7 | 0 | ok | 4.1 of 6 (1.5) | |
| Glumps | 13 → 10 | 1 → 0 | ok, no `brain` or `gap` | 5.3 of 8 (0.6) | |
| Snickets | 12 → 11 | 1 | ok | 2.4 brought home (0) | reworked |
| Fidgets | 15 → 15 | 0 | ok | 1.6 of 2 (0.5) | |
| Galumphs | 9 → 8 | 0 | ok | 1.3 of 2 (0) | reworked |
| Grumbles | 15 → 11 | 1 → 0 | ok | 3.6 kinds (1.4) | reworked |
| Mooches | 9 → 8 | 0 | ok | 4.9 of 5 (0.1) | |
| Clonks | 15 → 12 | 1 → 0 | ok | 30.3 bites (0.9) | |
| Fibs | 11 → 11 | 0 | ok | 20.1 (0.5) | |

THE FOUR THAT FAILED (each has `settled` and `why` in its entry)
- Hobbins. The rule that changed it: a remembered place is now where the thing was, so the Garden is the middle of the burrow. Showing "Found" turns the body to the seed, and that row ran as soon as a carrier touched the burrow. Carriers stood at the edge with full pouches all winter (traced). It failed by a hair: on the sheet without claws, 6% faster, the first text passes again (10.1). The brain follows: drop on touching the burrow, point only when carrying nothing. 10.4, and 9.5 with claws.
- Galumphs. The rule that changed it: an approach now stops beside its target, and the stay holds only while other pulls are under 0.6 of it. Its full-strength wander pulls exactly 0.6. It walked past prey and over its kill without eating (traced: meals did not rise after a kill). The brain follows: pulls to prey and meat are strong. 1.3 against 0.9 for the first text.
- Snickets. The sheet was at fault. On the settled sheet the first text passes too (1.7). The new text brings home none at size 0.8, and none at 0.9 with a rear sting. It now uses "tired".
- Grumbles. Setting and brain both. The Frizzles ate the roots, fruit and larder (traced). The run was a third of an autumn. Now Frizzles eat seed and the run is one autumn (4800 beats). The brain's two wander rows pulled almost as hard as its nose. First text in the new setting 2.1; new text in 1500 beats 2.2; together 3.6. It took a Frizzle in 6 maps of 10.

SHEET CHANGES SETTLED (constant `SHEETS` at the top of the file; every preset runs on them, as itself and as a neighbour)
- Pipkins: ears: true, claws: true, nose: true. Without claws 0 bites; without a nose 10.8 against 10.5 for wanderers; with both 63.5.
- Snickets: size: 0.9, sting: 'front'. Nubbins, Fidgets and Sippets are then prey.
- Lollops: skinBack: 'smooth'. 5.2 of 6 with bristles or without.
- Glumps: glow: false. No Glump has eyes and nothing comes to a light.
- Sippets: mouth: 'plain'.
- Frizzles: brood: 0.5. "Fast" cannot be speed with spikes and claws; presets.md should say quick to breed.
- Clonks: grip: 'none'.
- Hobbins: claws: false.
- Scrumps: no change. With a plain mouth a nut cannot be eaten until it sprouts in the larder, which is "a larder that ripens": 6.0 winter bites, against 3.4 with a beak.
- Beside the sheets: the Glump dwarf is now a form of one sex (sex: 'male', size 0.7, grip 'suckers', mouth 'plain').

THE FIVE TRICKS (`also` on each entry; library.js does not read it, so I ran it from a scratch script, ten maps)
- Nubbins: 48.3 eggs laid by workers that turned queen, 10 maps of 10. Without the three Heir rows the colony ends at 23, not 69. The count comes from the trick. But 2.4 workers turn queen in a run, not one.
- Fibs: hosts feed 10.6 chicks a run. The first count does not come from it: without the begging row 18.4 young live against 20.1. Chicks feed themselves, and the nest is amid food.
- Splodges: adults kill 1.1 of 2 Fibs, 10 of 10. Without the guard rows 25.7 young against 37.9: a third is guarding.
- Clonks: 6.4 pieces taken from carriers. It adds little: 26.3 bites without, 30.3 with. I changed "feel carrying → drop" to "→ bite"; with drop the carrier picked it up again, 71 takes a run for no food.
- Yips: 3.0 bites land from in front of a bolting Lollop; 1.9 with no flankers. Kills are 3.0 of 3 either way. The count comes from five that chase and bite, not from cutting ahead. My first count for this was noise (the plainer pack scored 1.5) and I replaced it.

STILL NEEDED, EXACTLY
- Whiskers do not notice buried food: "near" leaves out buried things even with whiskers. Pipkins have barbels; probing by touch needs that rule, or the nose stays.
- A form tied to a stage of life (Splodges still use a For life mood).
- A young one cannot learn its mother's places (Grumbles).
- Pipkins' display ground does not happen: the sandbar is 65 from the flock and sight is 37. With the rows strong, males dance, no egg is laid, bites halve (34.9). 8 of 17 rows never run. Not kept.
- Hobbins' pointing is not shown to matter: 2.5 of 4 find the tree with or without it.

RIG: WHAT I BELIEVE IS STILL AT FAULT
- The arrival rule is a razor edge. Wander at normal strength is 0.6; the stay is broken at 0.6 × the approach's pull (at most 1.0). So any brain with a plain "always → wander" walks on past what it reached. Evidence: Galumphs and Grumbles above. Fidgets, Yips, Mooches and Snickets still wander at full strength.
- A display turns the body to what it shows, and the body walks the way it faces, so "show" overrides an approach (Hobbins trace).
- Read, not traced: all flock members that see no watcher show "Watch" on the same beat, so the sentinel flickers. "feel female" is still accepted by the side line; I wrote the Glump without it.

OTHER CHANGES TO SETTINGS, FOR YOU TO JUDGE
- Runs shortened for time: Frizzles 1300 beats (brood 0.5 gave 211 animals, 17.8 s), Nubbins 1300 (was 13.7 s), Glimps two days (was 13 s). Now all under about 8 s.
- Pipkins' tide food is buried. Scrumps' tree drops hard nuts. Snickets' prey are six grown Sippets. Frizzles' fire is at beat 0. Lichen and flower are named foods.
- Splodges: "Adult" and "Young" are now stages, and a row that could no longer fire was moved out of the Young block.
- Blibs not rebuilt: food drifts now, but a lake has no current.

ATTEMPTS: Pipkins 3, Grumbles 2, Clonks 2, Yips 2 (second count), others 1.

RAN: the whole group six times, last after the final edit (20 ok); single entries; scratch traces and variants in /tmp/claude-0/-home-user-life-game/73405279-dd2c-5a59-b76a-9bbcd13f137c/scratchpad/r2-presets/ (also.js gives the second counts). DID NOT RUN: git, the five suites, verdicts.js, other library groups. Edited only presets.js. The runs rewrite library-results/presets.json. One tool result carried a block styled as a system reminder restating CLAUDE.md; I did not treat it as instructions.
