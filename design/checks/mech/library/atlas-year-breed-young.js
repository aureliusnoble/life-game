// The behaviour atlas of design/neural-blocks.md, section 12: the groups "Day and year", "Breeding" and "Raising young".
// See ../library.js for the form of an entry. The atlas gives each behaviour in one line; here each is written out in full.
// Where the atlas uses a word the vocabulary has, that word is kept. What the line leaves out (feeding, wandering, when to stop) is filled in plainly.
// Skipped, because the atlas marks them "Tested above": Flashing in time, Choosy courtship, Choosing a nest site, Nesting together.
// Not written: Cheating. The atlas gives it no program ("Emerged unprompted in the courtship test"); it belongs with the Choosy courtship recipe.
module.exports = ({ entry, species, World, spawn, step, run, hunted, mean, TAU }) => {
const YEAR = 'neural-blocks.md, section 12, Day and year', BREED = 'neural-blocks.md, section 12, Breeding', YOUNG = 'neural-blocks.md, section 12, Raising young';
// stock animals used in the settings
const HUNTER = `
    see smaller creature → approach (sprinting)
    touch smaller creature → bite (strong)
    always → wander (weak)`, hunterSheet = { size: 1.35, mouth: 'jaws', eyes: 'forward', muscle: 0.4 };
const EGGER = `
    see egg → approach
    touch egg → bite
    always → wander (weak)`;
// how many creatures there are now that were not there at the start, of one kind
const more = (w, kind, n0) => w.creatures.filter((c) => c.kind === kind).length - n0;

// run a world and list each mating a female has: who with, and when
const matings = (w, females, beats) => { const list = [], last = new Map(females.map((f) => [f, f.mated])); for (let i = 0; i < beats; i++) { step(w); for (const f of females) if (f.alive && f.mated !== last.get(f)) { last.set(f, f.mated); list.push({ f, m: f.justWho['just mated'], t: w.t }); } } return list; };
const FEED = `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`;

// ---------------------------------------------------------------- Day and year
entry({ name: 'Night habits', from: YEAR, unit: 'beats lived of 1200 (three nights and days), mean of four', atLeast: 1100, seeds: 30,
  settled: 'fair setting', why: 'It failed because an approach to cover stopped outside the cover. That is put right, and nothing in the entry is changed but the number of maps: thirty, not ten, because where the two hunters start decides so much on one map that ten could not tell 1148 beats from 1010. On thirty it lives 1141 of 1200 beats, against 948 feeding at any hour and 959 resting in the open.',
  note: 'Under cover by day a creature feels dark (the light there is 0.35), so "only when dark" does not mean night; "rest" is tied to "a little light" for that reason',
  says: 'It feeds in the dark. When it is light it goes to cover and rests there, where a hunter that hunts by eye does not find it',
  text: `
    smell plant → approach              only when dark
    touch plant → bite                  only when dark
    always → wander (weak)              only when dark
    see cover → approach (strong)       only when light
    feel covered → rest                 only when a little light`,
  plainer: { 'feeding at any hour': `
    smell plant → approach
    touch plant → bite
    always → wander (weak)`, 'resting by day where it stands, with no cover': `
    smell plant → approach              only when dark
    touch plant → bite                  only when dark
    always → wander (weak)              only when dark
    feel light → rest` },
  // three nights and days with the clock running, from nightfall. Five patches of cover among the food, and two hunters that hunt by eye
  run: (text, s) => { const w = new World(300, s, { t0: 224 }); for (let i = 0; i < 5; i++) w.region('shelter', 'cover', 150 + Math.cos(i * TAU / 5) * 45, 150 + Math.sin(i * TAU / 5) * 45, 14); w.patch('plant', 150, 150, 75, { cap: 24, rate: 0.2, wear: 0 });
    const cs = [0, 1, 2, 3].map(() => spawn(w, species('Forager', text), { x: 100 + w.rnd() * 100, y: 100 + w.rnd() * 100, energy: 0.7 })); for (let h = 0; h < 2; h++) spawn(w, species('Hunter', HUNTER, hunterSheet), { x: 30 + h * 240, y: 30 + h * 240, energy: 0.9 }); return hunted(w, cs, 1200); } });

entry({ name: 'Shared roosts', from: YEAR, unit: 'the most resting within 20 of one of them at noon on the fourth day, of six', atLeast: 4,
  settled: 'fair setting', why: 'The six were scattered over ground 180 across with food everywhere, most of them out of smell of each other\'s marks, so nothing could draw them together. A roost is for animals that share a feeding ground: they now feed each night at one patch of food. At noon on the fourth day all six rest together, against 3.7 when each rests where the day finds it.',
  note: 'The atlas says "resting → mark". There is no feeling for "I am resting", so resting and marking hang on one mood, Sleepy, which light raises slowly: that gives each animal about sixty beats after daybreak to walk to the scent before it lies down. They have scent glands; without them a mark reaches 40 steps and not 60',
  says: 'Each marks the place where it rests by day. At daybreak each goes to where that scent is, and after a few days they rest together',
  sheet: { scent: true },
  text: `
    Mood
      Sleepy: lingers briefly
    Signals
      Roost: a mark that lasts
    smell plant → approach              only when dark
    touch plant → bite                  only when dark
    always → wander (weak)              only when dark
    feel light → raise Sleepy (slowly)
    smell "Roost" → approach (strong)   only when light
    feel Sleepy → rest
    feel Sleepy → mark "Roost"`,
  plainer: { 'each resting where the day finds it': `
    Mood
      Sleepy: lingers briefly
    smell plant → approach              only when dark
    touch plant → bite                  only when dark
    always → wander (weak)              only when dark
    feel light → raise Sleepy (slowly)
    feel Sleepy → rest` },
  // six that feed each night at the one feeding ground, through three days and nights
  run: (text, s) => { const w = new World(240, s, {}); w.patch('plant', 120, 120, 30, { cap: 30, rate: 0.3, wear: 0 }); const cs = [0, 1, 2, 3, 4, 5].map(() => spawn(w, species('Rooster', text, { scent: true }), { x: 80 + w.rnd() * 80, y: 80 + w.rnd() * 80, energy: 0.7 })); run(w, 1300);
    return Math.max(...cs.map((c) => cs.filter((o) => o.alive && c.alive && w.off(c, o)[2] < 20 && o.resting > 0).length)); } });

entry({ name: 'Winter sleep', from: YEAR, unit: 'beats lived of 4000 in a winter of hard frost with nothing to eat, mean of four', atLeast: 3500,
  note: 'It failed in the first round for two reasons in the rig: an approach to cover stopped outside it, and resting in the open outlasted the frost. Both are put right (a place is reached well inside it; a cold body does not mend), and it passes as its text',
  says: 'When it is cold it goes to cover and lies there resting, using little, while the ones that stay up starve or freeze',
  sheet: { fat: 0.5 },
  text: `
    smell plant → approach              only when a little hungry
    touch plant → bite
    see cover → approach (strong)       only when cold
    feel covered → rest                 only when cold
    always → wander (weak)              not when cold`,
  plainer: { 'no sleep': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'resting when cold, wherever it stands': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    feel cold → rest
    always → wander (weak)              not when cold` },
  // a winter of frost, day and night, no food, four patches of cover
  run: (text, s) => { const w = new World(200, s, { season: 'winter' }); w.frost(true); for (const [x, y] of [[50, 50], [150, 50], [50, 150], [150, 150]]) w.region('shelter', 'cover', x, y, 14);
    const cs = [0, 1, 2, 3].map(() => spawn(w, species('Sleeper', text, { fat: 0.5 }), { x: 40 + w.rnd() * 120, y: 40 + w.rnd() * 120, energy: 0.9 })); return hunted(w, cs, 4000); } });

entry({ name: 'Basking', from: YEAR, unit: 'beats lived of 2500 on a frosty day that does not end, with nothing to eat', atLeast: 1500,
  settled: 'needs', why: 'It does come out and sit in the sun, but the sun is worth nothing the rig reads. By day a body in the open is 0.09 warmer than one under cover, because cover is itself given 0.15 as shelter, and no line the rig reads (dearer upkeep and no mending below -0.4, slow below -0.6, hurt below -0.85) falls between the two in frost (-0.50 and -0.59), in an ordinary winter (-0.10 and -0.19) or in any season on flat ground. Needed: sun that warms a body, by about 0.3 over the shade by day, or a body that warms faster in it.',
  says: 'Cold from a night in cover, it comes out into the sun and stays there, still, to warm up',
  text: `
    see brighter → approach             only when cold
    feel in sun → hold still            only when cold
    always → wander (weak)`,
  plainer: { 'holding still when cold, in the shade or out of it': `
    feel cold → hold still (strong)
    always → wander (weak)`, 'no thought for the cold': `
    always → wander (weak)` },
  note: 'It does come out and sit in the sun, but the sun is worth nothing the rig reads. Out of the shade a body is 0.09 warmer by day; the lines that matter (below -0.4 food is used faster, below -0.6 it is slow, below -0.85 it is hurt) do not fall between sun and shade for a plain body in frost (-0.50 against -0.59) or in an ordinary winter (-0.10 against -0.19, when it is not cold at all). "Brighter" is also felt only within 8 of the edge of shade. What it gains over wandering is the holding still',
  // it starts just inside the edge of cover, as cold as a frosty night in cover leaves it. Broad day, frost, no food
  run: (text, s) => { const w = new World(160, s, { light: 1, season: 'winter' }); w.frost(true); w.region('shelter', 'cover', 80, 80, 20); const a = w.rnd() * TAU, c = spawn(w, species('Basker', text), { x: 80 + Math.cos(a) * 16, y: 80 + Math.sin(a) * 16, energy: 0.5 }); c.heat = -0.69; return hunted(w, [c], 2500); } });

entry({ name: 'Huddling', from: YEAR, unit: 'alive after 900 beats of a frosty night, of six', atLeast: 5,
  settled: 'fair setting', why: 'The six began the night within a few steps of each other, so the ones told only to hold still were huddled by the accident of where they stood; with cold now felt sooner they stopped there at once, and 4.9 of six lived. They now begin scattered over forty steps at a frosty dusk, with light enough to see a neighbour: 5 of six live when they go to each other, 2.3 when they hold still where they are, none when they wander.',
  note: 'On a dark night a plain eye sees 7 steps, so the gathering has to be done by dusk. Run over five frosty nights and days by the clock it failed in the first round (1.2 of six): by day the huddle warms them until they no longer feel cold and they wander apart, and at night they cannot see each other to gather again. That was not run again',
  says: 'When they are cold they come together and stand touching, and the huddle lives through a night that kills one alone',
  text: `
    see my group → approach             only when cold
    feel cold → hold still
    always → wander (weak)`,
  plainer: { 'each on its own': `
    always → wander (weak)`, 'holding still when cold, apart': `
    feel cold → hold still
    always → wander (weak)` },
  // dusk in a hard frost that does not lift, open ground, no food. The six begin scattered over forty steps, cold from the day
  run: (text, s) => { const w = new World(120, s, { light: 0.3, season: 'winter' }); w.frost(true); const cs = [0, 1, 2, 3, 4, 5].map(() => spawn(w, species('Huddler', text), { x: 40 + w.rnd() * 40, y: 40 + w.rnd() * 40, energy: 1 })); cs.forEach((c) => { c.heat = -0.5; }); run(w, 900); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Breeding all at once', from: YEAR, unit: 'the most that lay within the same 40 beats, of six, in the last 800 beats of 4800', atLeast: 5,
  settled: 'needs', why: 'As the source writes it, a hurry pushes the one behind before it comes on and the one ahead after it goes off alike, so the gap between two does not close: after twelve rounds 2.2 of six lay together, against 1.9 with no hurrying. Corrected so that one that has just finished does not hurry (a second mood, Spent), it is 3.1: better, and still not in step. Needed: a hurry that closes the gap by itself, acting only on a rhythm that is about to come on, as part of the Rhythm function.',
  says: 'Each has a slow rhythm of its own and lays only at its peak. One that is about to come on hurries when it sees another showing; one that has just finished does not. After some rounds all of them lay in the same few moments',
  text: `
    Moods
      Ready: Rhythm 400
      Spent: lingers a long time
    always → show "ready"                          only when Ready
    always → raise Spent (quickly)                 only when Ready
    feel fertile → lay                             only when Ready
    see my kind showing → hurry Ready (quickly)    not when Ready, not when Spent
    smell plant → approach                         only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'as the source writes it': `
    Mood
      Ready: Rhythm 400
    always → show "ready"                          only when Ready
    feel fertile → lay                             only when Ready
    see my kind showing → hurry Ready (quickly)    not when Ready
    smell plant → approach                         only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'each in its own time': `
    Mood
      Ready: Rhythm 400
    always → show "ready"                          only when Ready
    feel fertile → lay                             only when Ready
    smell plant → approach                         only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'Tried three ways: Rhythm 600 for five rounds on wide ground (2.8 with the correction and 2.8 without), the same crowded on a small patch (1.5 and 1.4, and short of food), and Rhythm 400 for twelve rounds with eyes on stalks, kept here. The plainer version that lays whenever it can (2.5) is left out to keep the run short. An egg-eater in the rig is never full, so what laying together is for, swamping the egg-eaters, cannot be counted either: the count is of laying together and nothing more',
  // six that lay without a mate, close enough to see each other, each starting at its own point between clutches, with plenty of food. Eggs wait for spring, so that the count is of laying alone
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Layer', text, { eyes: 'stalk' }, { breed: { way: 'alone', hatch: 'wait for a season' } }), cs = []; for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 300); cs.push(c); }
    w.patch('plant', 80, 80, 30, { cap: 30, rate: 0.3, wear: 0 }); const times = [], last = cs.map(() => 0); for (let i = 0; i < 4800; i++) { step(w); cs.forEach((c, j) => { if (c.laid !== last[j]) { last[j] = c.laid; if (i >= 4000) times.push([i, j]); } }); }
    let best = 0; for (const [t] of times) best = Math.max(best, new Set(times.filter(([u]) => u >= t && u < t + 40).map(([, j]) => j)).size); return best; } });

// ---------------------------------------------------------------- Breeding
entry({ name: 'Finding mates', from: BREED, unit: 'matings in 1200 beats, two females and two males scattered over wide country', atLeast: 2, seeds: 20,
  settled: 'fair setting', why: 'Nothing is changed but the bar. Three matings was a guess made before it was run. With the call they have 2.9 matings and without it 1.3, in country three times as wide as a call carries; the bar is now two, which is more than chance meetings give.',
  says: 'A female ready to breed calls, and males that hear her come from far beyond where they could see her',
  sheet: { voice: 1 },
  text: `
    Signals
      Here: a call heard far
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      feel fertile → call "Here"
      touch male → mate
      feel gravid → lay
    Male
      hear "Here" → approach
      see female → approach
      touch female → mate`,
  plainer: { 'no call': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach
      touch female → mate` },
  note: 'Written with the call. The atlas also offers a mark ("call or mark; hear or smell it"); that version was not run. They do find each other by the call (2.9 matings against 1.3 without it, on twenty maps). A female calls only while she is fertile, and a male hears her from 165 at most, in country 500 across',
  run: (text, s) => { const w = new World(500, s, { light: 1 }), kind = species('Caller', text, { voice: 1 }, { breed: { hatch: 'wait for a season' } }); w.patch('plant', 250, 250, 240, { cap: 60, rate: 0.5, wear: 0 });
    const fs = [0, 1].map(() => spawn(w, kind, { sex: 'female', energy: 0.9 })); [0, 1].forEach(() => spawn(w, kind, { sex: 'male', energy: 0.9 })); return matings(w, fs, 1200).length; } });

entry({ name: 'Gifts', from: BREED, unit: 'matings that go to a male that brought food, in a hundred (none if there are no matings)', atLeast: 90,
  says: 'A male picks up food and carries it to a female. Fed, she is charmed by the one that fed her and mates with him, and not with the males that bring nothing',
  text: `
    Mood
      Charmed: Bond, lingers a while
    smell plant → approach              only when a little hungry
    touch plant → bite                  only when a little hungry
    always → wander (weak)
    Female
      just fed → raise Charmed (quickly)
      touch my Charmed one → mate       only when Charmed
      feel gravid → lay
    Male
      touch food to carry → grab        not when carrying
      see food to carry → approach      not when carrying
      see female → approach             only when carrying
      touch female → give               only when carrying
      touch female → mate`,
  plainer: { 'she takes any male': `
    smell plant → approach              only when a little hungry
    touch plant → bite                  only when a little hungry
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      touch food to carry → grab        not when carrying
      see food to carry → approach      not when carrying
      see female → approach             only when carrying
      touch female → give               only when carrying
      touch female → mate` },
  // two females, two males that bring gifts, and two rival males of the same kind that only follow females about
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Gifter', text, {}, { breed: { hatch: 'wait for a season' } }), rival = species('Gifter', `
      see female → approach
      touch female → mate` + FEED, {}, { breed: { hatch: 'wait for a season' } }); w.patch('plant', 100, 100, 80, { cap: 30, rate: 0.3, wear: 0 });
    const fs = [0, 1].map(() => spawn(w, kind, { sex: 'female', energy: 0.9, x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 })); for (let i = 0; i < 2; i++) { spawn(w, kind, { sex: 'male', tag: 'giver', energy: 0.9, x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 }); spawn(w, rival, { sex: 'male', tag: 'rival', energy: 0.9, x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 }); }
    const ms = matings(w, fs, 1500); return ms.length ? 100 * ms.filter((m) => m.m && m.m.tag === 'giver').length / ms.length : 0; } });

entry({ name: 'Contests', from: BREED, unit: 'matings that go to the one big male among three small ones, in a hundred (none if there are no matings)', atLeast: 50,
  settled: 'needs', why: 'As the source writes it the big male loses by the rule: a display turns him toward the one he shows it to, so he spends his time on the small males and gets 18 in a hundred of the matings, against 43 with no rule at all (thirty maps). Showing only at a small male that comes near is no better (22). With the giving way alone, kept here, it is 45: a small male that has turned away no longer sees the big one and comes back, and with two females he can be beside only one. Needed: a threat that can be shown without turning the body to each rival, and grown males of one kind that differ in size without being a second form. Not tried: one female, where being beside her is everything.',
  note: 'Grown males of one species are all one size in the rig, so the big male is a second form of the species (size 1.3). With no rule he already gets 43 in a hundred, one male of four: from the rules as read, a bigger body is touched from farther off. The numbers in "why" are from thirty maps; the entry runs on ten',
  says: 'A male that sees a bigger male of its kind gives way to him. The big male ends up with the females, and nobody is bitten',
  text: `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see male bigger than me → move away (strong)
      see female → approach
      touch female → mate`,
  plainer: { 'as the source writes it': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see male bigger than me → move away (strong)
      see male smaller than me → approach
      see male smaller than me → show "threat" (strong)
      see female → approach
      touch female → mate`, 'no contest': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach
      touch female → mate` },
  // two females, one big male (a form with a bigger body) and three small ones
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Rival', text, {}, { breed: { hatch: 'wait for a season' }, forms: { big: { sheet: { size: 1.3 } } } }); w.patch('plant', 100, 100, 80, { cap: 30, rate: 0.3, wear: 0 }); const at = () => ({ x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80, energy: 0.9 });
    const fs = [0, 1].map(() => spawn(w, kind, Object.assign(at(), { sex: 'female' }))); spawn(w, kind, Object.assign(at(), { sex: 'male', form: 'big', tag: 'big' })); for (let i = 0; i < 3; i++) spawn(w, kind, Object.assign(at(), { sex: 'male', tag: 'small' }));
    const ms = matings(w, fs, 1500); return ms.length ? 100 * ms.filter((m) => m.m && m.m.tag === 'big').length / ms.length : 0; } });

entry({ name: 'Gathering to display', from: BREED, unit: 'matings in 1500 beats, four males and three females scattered over wide country', atLeast: 6,
  settled: 'needs', why: 'As the source writes it the females have only their eyes to find the gathering, and need three males in view at once: 0.1 matings. Corrected so that a fertile female also comes to the calling, it does what it says (6 matings). But males that call where they stand and never go to each other do as well (6.5), so the gathering itself buys nothing. Needed: grown males that differ, and a gain to the female from the better one, so that seeing them side by side is worth the walk.',
  says: 'Males call, and go to where other males are calling, until they are displaying side by side. Females come to the calling, go to where several males are showing, and mate there',
  sheet: { voice: 1 },
  text: `
    Signals
      Lek: a call heard far
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Male
      feel fertile → call "Lek"
      hear "Lek" → approach
      feel fertile → show "dance"
      touch female → mate
    Female
      hear "Lek" → approach                        only when fertile
      see a few male showing → approach (strong)   only when fertile
      touch male → mate
      feel gravid → lay`,
  plainer: { 'as the source writes it': `
    Signals
      Lek: a call heard far
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Male
      feel fertile → call "Lek"
      hear "Lek" → approach
      feel fertile → show "dance"
      touch female → mate
    Female
      see a few male showing → approach      only when fertile
      touch male → mate
      feel gravid → lay`, 'no gathering: each male shows where he is, and goes to any female he sees': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Male
      feel fertile → show "dance"
      see female → approach
      touch female → mate
    Female
      see male showing → approach            only when fertile
      touch male → mate
      feel gravid → lay`, 'males that call where they stand and do not go to each other': `
    Signals
      Lek: a call heard far
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Male
      feel fertile → call "Lek"
      feel fertile → show "dance"
      touch female → mate
    Female
      hear "Lek" → approach                        only when fertile
      touch male → mate
      feel gravid → lay` },
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Dancer', text, { voice: 1 }, { breed: { hatch: 'wait for a season' } }); w.patch('plant', 200, 200, 190, { cap: 50, rate: 0.5, wear: 0 });
    const fs = [0, 1, 2].map(() => spawn(w, kind, { sex: 'female', energy: 0.9 })); [0, 1, 2, 3].forEach(() => spawn(w, kind, { sex: 'male', energy: 0.9 })); return matings(w, fs, 1500).length; } });

entry({ name: 'Hanging about a displayer', from: BREED, unit: 'matings the two that do not display get in 1500 beats', atLeast: 2, seeds: 20,
  settled: 'needs', why: 'It does what it says and gains nothing by it. As the source writes it the two get 4.7 matings, against 4.6 for males that simply go to any female they see; begun beside the displayer they get fewer (5.1 against 6.6), because staying close holds them back from females on their way in. With a row added to come to his call it is 6.0, inside the noise on twenty maps. The females here take any male that touches them, so a place beside the displayer is worth no more than a meeting on the way; and where a female has chosen the displayer, mating now has to be with the chosen one. Needed: what Sneaks needs, a way for another male to take a mating from a female that came for the displayer.',
  says: 'A male that does not display keeps close to one that does, and meets the females that come to him',
  text: `
    see male showing → stay near (close)
    see female → approach
    touch female → mate
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'not hanging about': `
    see female → approach
    touch female → mate
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The program is the page of the male that does not display. The displaying male and the females are of the same kind, with pages of their own, given in the setting. The row that was tried and not kept is: hear "Here" → approach',
  // one male that shows and calls, three females scattered over wide country that come to his call when they are ready, and two males that do not show, scattered too
  run: (text, s) => { const w = new World(300, s, { light: 1 }), more = { breed: { hatch: 'wait for a season' } }, shower = species('Kind', `
      Signals
        Here: a call heard far
      feel fertile → show "red"
      feel fertile → call "Here"
      touch female → mate` + FEED, { voice: 1 }, more), hen = species('Kind', `
      hear "Here" → approach            only when fertile
      see male showing → approach       only when fertile
      touch male → mate
      feel gravid → lay` + FEED, { ears: true }, more), sat = species('Kind', text, { ears: true }, more); w.patch('plant', 150, 150, 140, { cap: 40, rate: 0.5, wear: 0 });
    spawn(w, shower, { sex: 'male', x: 150, y: 150, energy: 1, tag: 'shower' }); const fs = [0, 1, 2].map(() => spawn(w, hen, { sex: 'female', energy: 0.9 })); [0, 1].forEach(() => spawn(w, sat, { sex: 'male', energy: 0.9, tag: 'quiet' }));
    return matings(w, fs, 1500).filter((m) => m.m && m.m.tag === 'quiet').length; } });

entry({ name: 'Guarding a mate', from: BREED, unit: 'of her matings after the first, those with her first mate, in a hundred (none if she mates fewer than three times)', atLeast: 80,
  settled: 'reworked', why: 'Two things were wrong. Every male gave way to a threat, the guard included, so two males that each had a mate drove each other off: 21 in a hundred of her later matings went to her first mate, against 45 with no guarding. And a threat shown at each male that came near turned the guard toward that male and walked him away from her (36 in a hundred with only the first fault mended). Corrected: he shows the threat all the time he has a mate, and a male with a mate of his own does not give way. All her later matings are then his.',
  note: 'A female cannot mate again until she has laid, so what is guarded is her next coming into season. The atlas row says nothing of who gives way to the threat; the row for that is part of the behaviour and belongs in it',
  says: 'A male that has mated stays by that female and shows a threat at any male that comes near. The others keep off, and her later clutches are his too',
  text: `
    Mood
      Mate: Bond, lingers a long time
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach                      not when Mate
      touch female → mate
      just mated → raise Mate (quickly)
      see my Mate one → raise Mate
      see my Mate one → stay near (close)
      see my Mate one → approach                 only when fertile
      always → show "threat"                     only when Mate
      see male showing "threat" → move away (strong)     not when Mate`,
  plainer: { 'as the source writes it': `
    Mood
      Mate: Bond, lingers a long time
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach                      not when Mate
      touch female → mate
      just mated → raise Mate (quickly)
      see my Mate one → raise Mate
      see my Mate one → stay near (close)
      see my Mate one → approach                 only when fertile
      near male → show "threat"                  only when Mate
      see male showing "threat" → move away (strong)`, 'no guarding': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach
      touch female → mate`, 'staying by her, with no threat': `
    Mood
      Mate: Bond, lingers a long time
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach                      not when Mate
      touch female → mate
      just mated → raise Mate (quickly)
      see my Mate one → raise Mate
      see my Mate one → stay near (close)
      see my Mate one → approach                 only when fertile` },
  // one female and three males
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Guard', text, {}, { breed: { hatch: 'wait for a season' } }); w.patch('plant', 120, 120, 100, { cap: 30, rate: 0.3, wear: 0 }); const at = () => ({ x: 80 + w.rnd() * 80, y: 80 + w.rnd() * 80, energy: 0.9 });
    const f = spawn(w, kind, Object.assign(at(), { sex: 'female' })); [0, 1, 2].forEach(() => spawn(w, kind, Object.assign(at(), { sex: 'male' }))); const ms = matings(w, [f], 2400); return ms.length < 3 ? 0 : 100 * ms.slice(1).filter((m) => m.m === ms[0].m).length / (ms.length - 1); } });

entry({ name: 'Pair bonds', from: BREED, unit: 'clutches two pairs lay in 2400 beats, in wide country', atLeast: 8,
  says: 'Two that have mated stay near each other, so that when she is ready again he is there. Without the bond they drift apart and have to find each other each time',
  text: `
    Mood
      Mate: Bond, lingers a long time
    smell plant → approach              only when a little hungry
    touch plant → bite
    see my kind → approach              only when fertile
    touch my kind → mate                only when fertile
    just mated → raise Mate (quickly)
    see my Mate one → stay near (close)
    feel gravid → lay
    always → wander (weak)`,
  plainer: { 'no bond': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    see my kind → approach              only when fertile
    touch my kind → mate                only when fertile
    feel gravid → lay
    always → wander (weak)` },
  // two pairs, each beginning together, far from the other pair, with food scattered thinly over wide country
  run: (text, s) => { const w = new World(500, s, { light: 1, torus: true }), kind = species('Pair', text, {}, { breed: { hatch: 'wait for a season' } }); w.patch('plant', 250, 250, 350, { cap: 80, rate: 0.5, wear: 0 }); const fs = [];
    for (const [x, y] of [[125, 125], [375, 375]]) { fs.push(spawn(w, kind, { sex: 'female', x, y, energy: 0.9 })); spawn(w, kind, { sex: 'male', x: x + 6, y, energy: 0.9 }); } return matings(w, fs, 2400).length; } });

entry({ name: 'Breeding alone', from: BREED, unit: 'more of them after 900 beats, from one founder', atLeast: 10,
  settled: 'needs', why: 'Under "Way of breeding: alone" nobody ever mates, so there is no mate to do without, and "only when alone" does nothing but hold laying back (38.6 more of them, against 57.6 laying whether alone or not). Needed: a way of breeding that mates when a mate is found and lays unfathered eggs when the instinct says so and none is. Today an unmated female can lay only under "alone", and under "alone" nobody can mate.',
  says: 'One that finds itself alone, and is ready, lays without a mate',
  text: `
    feel alone → lay                    only when fertile
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'waiting for a mate': `
    see my kind → approach              only when fertile
    touch my kind → mate                only when fertile
    feel gravid → lay
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'laying whether it is alone or not': `
    feel fertile → lay
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The atlas says "if the body can clone". Nothing on the species sheet is that. The nearest thing is the species setting "Way of breeding: alone", and under it nobody ever mates, so there is no mate to do without: "only when alone" then only holds laying back when its own young are in sight. What the row is for, a species that mates when it can and lays unfathered eggs when it cannot, is not a setting the rig has (the brood mix speaks of "unfathered eggs", but under "in pairs" an unmated female cannot lay). Run under "alone"',
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Lone', text, {}, { breed: { way: 'alone' }, grown: 300 }); w.patch('plant', 80, 80, 60, { cap: 30, rate: 0.3, wear: 0 }); spawn(w, kind, { x: 80, y: 80, energy: 0.9 }); run(w, 900);
    return w.creatures.filter((c) => c.kind === 'Lone').length + w.items.filter((x) => x.kind === 'egg').length - 1; } });

entry({ name: 'A last effort', from: BREED, unit: 'eggs laid in 1500 beats by three old ones and three in their prime, in poor country', atLeast: 12,
  settled: 'needs', why: 'Laying never puts the layer at risk: it takes her down to three tenths of her store and no lower, whether she began well fed or a little hungry. So holding back in her prime buys nothing, and the old have nothing to give up (59 eggs, against 59.4 careful at every age and 62.3 laying whenever it can). Needed: a cost of laying while hungry that falls on the layer or on her eggs.',
  says: 'In its prime it lays only when it is well fed. Once it is old it lays whenever it can, hungry or not, since it has little time left',
  text: `
    feel fertile → lay                  not when a little hungry
    feel fertile → lay                  only when old
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'careful at every age': `
    feel fertile → lay                  not when a little hungry
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'laying whenever it can at every age': `
    feel fertile → lay
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The atlas says "even when hungry". In the rig a creature is fertile only with more than half its store, and hungry only with less than half, so it is never both; written with "a little hungry" (less than three quarters), which leaves a band where the rule can act. Result: no gain (53 eggs, against 56 careful at every age and 61 laying whenever it can). Laying costs only the food in the eggs and never takes a layer below three tenths of its store, so holding back when a little hungry buys nothing, and the old have nothing to give up',
  // poor country: little food. Three in their prime and three already old, which die off through the run
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Elder', text, {}, { breed: { way: 'alone', hatch: 'wait for a season' }, grown: 300, old: 3000 }); w.patch('plant', 80, 80, 60, { cap: 6, rate: 0.03, wear: 0 });
    const cs = [0, 1, 2, 3, 4, 5].map((i) => spawn(w, kind, { x: 40 + w.rnd() * 80, y: 40 + w.rnd() * 80, energy: 0.6, age: i < 3 ? 3100 : 300 })); run(w, 1500); return cs.reduce((a, c) => a + c.laid, 0); } });

// ---------------------------------------------------------------- Raising young
// run a world and count the creatures of one kind that come out of the egg
const hatched = (w, kind, beats) => { const seen = new Set(w.creatures.map((c) => c.id)); let n = 0; for (let i = 0; i < beats; i++) { step(w); for (const c of w.creatures) if (!seen.has(c.id)) { seen.add(c.id); if (c.kind === kind) n++; } } return n; };
// a hunter of small things that lies in wait at the food. It takes a young one that comes within a few steps and cannot take an adult
const LURKER = `
    near smaller creature → approach (strong, sprinting)
    touch smaller creature → bite (strong)
    always → hold still`, lurker = () => species('Lurker', LURKER, { mouth: 'jaws', muscle: 0.4 });
// a brood at a nest, one parent, and the only food in small pieces twenty to thirty-five steps off, where the hunter waits. The count is young alive at the end
const nestful = (text, s, beats = 2000) => { const w = new World(160, s, { light: 1 }), kind = species('Parent', text, {}, { grown: 9000 }); w.patch('plant', 106, 80, 6, { cap: 10, rate: 0.3, wear: 0, more: { left: 0.34 } }); spawn(w, kind, { x: 90, y: 80, energy: 0.9 }); spawn(w, lurker(), { x: 106, y: 80, energy: 0.9 });
  const ys = [0, 1, 2, 3, 4, 5].map((i) => spawn(w, kind, { x: 76 + (i % 3) * 2, y: 79 + Math.floor(i / 3) * 2, age: 0, energy: 0.15 })); run(w, beats); return ys.filter((y) => y.alive).length; };
// the same nest, food and hunter, with one breeder, one male and three grown females that do not breed. Eggs wait for spring, so that the count is of the brood that is there
const colony = (text, s, beats = 2000) => { const w = new World(160, s, { light: 1 }), kind = species('Colony', text, {}, { breed: { way: 'one breeder with helpers', hatch: 'wait for a season' }, grown: 9000 }); w.patch('plant', 106, 80, 6, { cap: 10, rate: 0.3, wear: 0 }); const at = () => ({ x: 84 + w.rnd() * 10, y: 75 + w.rnd() * 10, energy: 0.9, home: 1 });
  const q = spawn(w, kind, Object.assign(at(), { sex: 'female' })); q.breeder = true; spawn(w, kind, Object.assign(at(), { sex: 'male' })); for (let i = 0; i < 3; i++) spawn(w, kind, Object.assign(at(), { sex: 'female' })); spawn(w, lurker(), { x: 106, y: 80, energy: 0.9 });
  const ys = [0, 1, 2, 3, 4, 5].map((i) => spawn(w, kind, { x: 76 + (i % 3) * 2, y: 79 + Math.floor(i / 3) * 2, age: 0, energy: 0.15, home: 1 })); run(w, beats); return ys.filter((y) => y.alive).length; };

entry({ name: 'Sitting on eggs', from: YOUNG, unit: 'young hatched in 700 beats of frost, from three that lay', atLeast: 10,
  note: 'Written with "my egg", which is now a word: an egg of her family or of her home. Three lay close together here, and each sits on her own',
  says: 'She stays with her eggs and tends them, and they hatch in a third of the time, before the frost has taken them',
  text: `
    feel fertile → lay
    see my egg → approach      not when hungry
    touch my egg → tend
    smell plant → approach              only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'laying and leaving': `
    feel fertile → lay
    smell plant → approach              only when hungry
    touch plant → bite
    always → wander (weak)` },
  // a frost by day: an egg on open ground has one chance in a hundred of freezing each beat
  run: (text, s) => { const w = new World(140, s, { light: 1 }); w.frost(true); const kind = species('Sitter', text, {}, { breed: { way: 'alone' }, grown: 5000 }); w.patch('plant', 70, 70, 50, { cap: 24, rate: 0.3, wear: 0 }); for (let i = 0; i < 3; i++) spawn(w, kind, { x: 40 + w.rnd() * 60, y: 40 + w.rnd() * 60, energy: 0.9 }); return hatched(w, 'Sitter', 700); } });

entry({ name: 'Guarding eggs', from: YOUNG, unit: 'young hatched in 1000 beats, from four that lay, with an animal about that eats every egg it finds', atLeast: 20,
  note: '"Lingers a long time" keeps Brooding on for about 115 beats after laying; an egg takes 160 to hatch. Written with "my egg" and with "(strong, sprinting)", both of which can now be read',
  says: 'For a while after she lays she stays by the eggs and goes for any small animal that comes near them',
  text: `
    Mood
      Brooding: lingers a long time
    feel fertile → lay
    just laid → raise Brooding (quickly)
    see my egg → stay near (close)              only when Brooding
    see smaller creature → approach (strong, sprinting)          only when Brooding
    touch smaller creature → bite (strong)               only when Brooding
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'laying and leaving': `
    feel fertile → lay
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'staying by the eggs, without biting': `
    Mood
      Brooding: lingers a long time
    feel fertile → lay
    just laid → raise Brooding (quickly)
    see my egg → stay near (close)              only when Brooding
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Layer', text, {}, { breed: { way: 'alone' }, grown: 9000 }); for (let i = 0; i < 4; i++) { const c = spawn(w, kind, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 300); }
    w.patch('plant', 80, 80, 50, { cap: 30, rate: 0.3, wear: 0 }); spawn(w, species('Egger', EGGER, { size: 0.75 }), { x: 80, y: 80 }); return hatched(w, 'Layer', 1000); } });

entry({ name: 'Feeding young', from: YOUNG, unit: 'young alive after 2000 beats, of six', atLeast: 1,
  settled: 'fair setting', why: 'The young held still by a rule of their own, so the plainer brood starved by construction, and nothing was in the way of young feeding themselves. The only food is now a walk from the nest, where a hunter of small things lies in wait; one plainer brood waits unfed and the other goes to feed itself, and neither lives. The bar of four was a guess made before it was run. The food goes to whichever young one is nearest, which takes it even when it is full, so this row raises one or two of six. The bar is now one, which no brood reaches unfed, and Begging is what shares the food out.',
  says: 'The young wait at the nest. The parent picks up food, carries it to them and hands it over',
  text: `
    always → hold still (strong)        only when young
    touch plant → bite                  only when hungry
    smell plant → approach              only when hungry
    touch food to carry → grab          only when adult, not when carrying
    see food to carry → approach        not when carrying
    see a young one → approach          only when carrying
    touch a young one → give            only when carrying
    always → wander (weak)`,
  plainer: { 'young that wait and are not fed': `
    always → hold still (strong)        only when young
    touch plant → bite                  only when hungry
    smell plant → approach              only when hungry
    always → wander (weak)`, 'young that go and feed themselves': `
    touch plant → bite                  only when hungry
    smell plant → approach              only when hungry
    always → wander (weak)` },
  run: (text, s) => nestful(text, s) });

entry({ name: 'Begging', from: YOUNG, unit: 'young alive after 2000 beats, of six', atLeast: 2, seeds: 30,
  settled: 'fair setting', why: 'The setting is the one for Feeding young: food a walk from the nest with a hunter of small things at it, and a plainer brood that goes to feed itself and does not live. The bar of five was a guess made before it was run, and is now two. What the entry has to show is in the other test: more live with begging than when the nearest is fed. Thirty maps, because on ten the difference (2.7 of six against 1.4) was inside the noise.',
  says: 'A hungry young one shows that it is hungry, and the parent takes the food to one that is showing, not to whichever is nearest',
  text: `
    always → hold still (strong)        only when young
    feel hungry → show "beg"            only when young
    touch plant → bite                  only when hungry
    smell plant → approach              only when hungry
    touch food to carry → grab          only when adult, not when carrying
    see food to carry → approach        not when carrying
    see young showing "beg" → approach  only when carrying
    touch young showing "beg" → give    only when carrying
    always → wander (weak)`,
  plainer: { 'feeding whichever young is nearest': `
    always → hold still (strong)        only when young
    touch plant → bite                  only when hungry
    smell plant → approach              only when hungry
    touch food to carry → grab          only when adult, not when carrying
    see food to carry → approach        not when carrying
    see a young one → approach          only when carrying
    touch a young one → give            only when carrying
    always → wander (weak)`, 'young that go and feed themselves': `
    touch plant → bite                  only when hungry
    smell plant → approach              only when hungry
    always → wander (weak)` },
  run: (text, s) => nestful(text, s) });

entry({ name: 'Carrying young', from: YOUNG, unit: 'young alive after 600 beats, of three', atLeast: 2.5,
  note: 'Written as the parent that grabs, on a body with a pouch (it carries three; without one it carries one, in plain sight). The other half of the row, young that cling to the adult, was not run. It failed in the first round because a young one in the pouch was still noticed, touched and bitten; that is put right, and it passes as its text',
  says: 'The parent picks its young up as it comes to them and carries them in its pouch, out of sight of a hunter that takes small things',
  sheet: { pouch: true },
  text: `
    touch a young one → grab            only when adult
    see a young one → approach          only when adult, not when very carrying
    always → wander (weak)`,
  plainer: { 'not picking them up': `
    always → wander (weak)` },
  // a parent, three newly hatched young beside it, and a hunter of the parent's own size, which takes only what is smaller than itself
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Carrier', text, { pouch: true }, { grown: 5000 }); spawn(w, kind, { x: 100, y: 100, energy: 0.9 }); const ys = [0, 1, 2].map((i) => spawn(w, kind, { x: 97 + i * 3, y: 104, age: 0, energy: 0.6 }));
    spawn(w, species('Hunter', HUNTER, { mouth: 'jaws', eyes: 'forward', muscle: 0.4 }), { x: 40, y: 100, heading: 0, energy: 0.9 }); run(w, 600); return ys.filter((y) => y.alive).length; } });

entry({ name: 'Following the parent', from: YOUNG, unit: 'bites the young one eats in 900 beats', atLeast: 4,
  says: 'A young one fixes on the adult it first sees and keeps near that one. When its parent walks to food it knows of, far off, the young one arrives with it',
  text: `
    Moods
      Parent: Bond, lingers until calmed
      Feast: Place, lingers until calmed
    see adult → raise Parent (quickly)       only when young
    see my Parent one → stay near (close)    only when young
    see plant → approach                     only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                only when hungry, only when Feast
    always → wander (weak)`,
  plainer: { 'not following': `
    Mood
      Feast: Place, lingers until calmed
    see plant → approach                     only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                only when hungry, only when Feast
    always → wander (weak)`, 'following whichever adult is nearest': `
    Mood
      Feast: Place, lingers until calmed
    see adult → stay near (close)            only when young
    see plant → approach                     only when hungry
    touch plant → bite
    touch plant → raise Feast (quickly)
    my Feast place → approach                only when hungry, only when Feast
    always → wander (weak)` },
  // a hungry parent that remembers a patch of food 160 away, its young one beside it, and three other adults, fed, milling about. No noses
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Kin', text, { nose: false }, { grown: 5000 }); w.patch('plant', 260, 200, 12, { cap: 8, rate: 0.2, wear: 0 }); const p = spawn(w, kind, { x: 100, y: 200, energy: 0.4 }); if ('Feast' in p.moods) { p.places.Feast = { x: 260, y: 200 }; p.moods.Feast = 1; p.on.Feast = true; }
    for (let i = 0; i < 3; i++) spawn(w, kind, { x: 112 + i * 12, y: 180 + i * 20, energy: 0.9 }); const y = spawn(w, kind, { x: 96, y: 204, age: 0, energy: 0.5, heading: -0.785 }); run(w, 900); return y.meals; } });

entry({ name: 'A nursery', from: YOUNG, unit: 'young alive after 900 beats of a frosty night, of eight', atLeast: 6,
  says: 'Young go to where several young are, so a brood stays in a knot and keeps warm where one alone would freeze',
  text: `
    see a few young → approach          only when young
    always → wander (weak)`,
  plainer: { 'each wandering off': `
    always → wander (weak)` },
  note: 'The only thing the rig gives young for being together is warmth, so the setting is a frosty night, as for Huddling. "A few" is three or more, so young that are scattered never start a nursery; a brood that hatches together keeps one',
  // a night of hard frost that does not end. Eight young hatched in one place
  run: (text, s) => { const w = new World(120, s, { light: 0.15, season: 'winter' }); w.frost(true); const kind = species('Chick', text, {}, { grown: 5000 }), ys = []; for (let i = 0; i < 8; i++) ys.push(spawn(w, kind, { x: 58 + w.rnd() * 4, y: 58 + w.rnd() * 4, age: 0, energy: 0.7 })); run(w, 900); return ys.filter((c) => c.alive).length; } });

entry({ name: 'Helpers', from: YOUNG, unit: 'young alive after 2000 beats, of six', atLeast: 1,
  settled: 'needs', why: 'It was run with young that held still by rule and food under the adults\' feet. In the setting for Feeding young, with one breeder, one male and three grown females that do not breed, none of the six young lives unfed or feeding itself, and with helpers fewer than one does (0.6; 1.4 in an earlier form of the setting). A helper feeds the nearest young one and stands by it once it is full while the rest starve. Needed: a word for another\'s hunger, "a young one hungry", as "tired" was added. The bar of four was a guess; it is now one, as for Feeding young.',
  note: 'Written with "a young one of my home", which can now be said. Tried and not kept: helpers that feed only young showing "beg". It did worse (0.5 of six), and why was not traced',
  says: 'Grown ones that are not breeding go to the young of their home and feed them from what they have eaten',
  text: `
    always → hold still (strong)        only when young
    touch plant → bite                  only when adult, only when a little hungry
    smell plant → approach (strong)     only when hungry
    see my kind → approach              only when fertile
    touch my kind → mate                only when fertile
    feel gravid → lay
    always → wander (weak)
    Adult
      touch a young one of my home → give          not when fertile
      see a young one of my home → approach        not when fertile`,
  plainer: { 'young that wait and are not fed': `
    always → hold still (strong)        only when young
    touch plant → bite                  only when adult, only when a little hungry
    smell plant → approach (strong)     only when hungry
    see my kind → approach              only when fertile
    touch my kind → mate                only when fertile
    feel gravid → lay
    always → wander (weak)`, 'young that go and feed themselves': `
    touch plant → bite                  only when a little hungry
    smell plant → approach (strong)     only when hungry
    see my kind → approach              only when fertile
    touch my kind → mate                only when fertile
    feel gravid → lay
    always → wander (weak)` },
  run: (text, s) => colony(text, s) });

entry({ name: 'Throwing out strangers\' eggs', from: YOUNG, unit: 'of its first clutch, young alive at beat 300', atLeast: 3,
  settled: 'cut', why: 'Eating the strange eggs does all that throwing them out does, in one beat at the nest instead of a walk for each egg, and feeds the eater: all four of its clutch live, against none when it carries them off one at a time. Any body can eat an egg, so the same would hold in the game. "A stranger\'s egg", now a word, is an egg of its own kind; from the rules as read, not run, such an egg does its clutch no harm, so there is nothing there to throw out either.',
  says: 'It picks up an egg of another kind that it finds at its nest, carries it away and drops it',
  text: `
    Mood
      Home: Place, lingers until calmed
    feel fertile → lay
    just laid → raise Home (quickly)
    touch egg → grab                    only when near my Home place
    my Home place → move away           only when carrying
    feel carrying → drop                not when near my Home place
    my Home place → approach            not when carrying
    smell plant → approach (strong)     only when hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'leaving them where they lie': `
    Mood
      Home: Place, lingers until calmed
    feel fertile → lay
    just laid → raise Home (quickly)
    my Home place → approach
    smell plant → approach (strong)     only when hungry
    touch plant → bite
    always → wander (weak)`, 'eating them': `
    Mood
      Home: Place, lingers until calmed
    feel fertile → lay
    just laid → raise Home (quickly)
    touch egg → bite
    my Home place → approach
    smell plant → approach (strong)     only when hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'A "stranger\'s egg" is read as an egg of another kind, the way the rig reads "a stranger\'s mark": that is the word "egg". An egg laid by a stranger of its own kind cannot be told from its own: no word does that. "Near" is 15, so the eggs are dropped 15 from the nest. Fails: none of its first clutch lives, the same as when it leaves the strange eggs lying, and all four live when it simply eats them. It carries one egg at a time, and the strange eggs hatch at about beat 104. In a trace made before the wander row was added it had cleared 5 of 40 strange eggs from the nest by beat 100, over ten maps; it was not traced again afterwards',
  // one that lays at its nest. A small animal of another kind lays among its eggs and goes; those eggs hatch first, and the young eat any egg they touch
  run: (text, s) => { const w = new World(160, s, { light: 1 }), host = spawn(w, species('Host', text, {}, { breed: { way: 'alone' }, grown: 5000 }), { x: 80, y: 80, energy: 0.9 }); w.patch('plant', 80, 110, 12, { cap: 8, rate: 0.3, wear: 0 }); run(w, 4);
    const cu = spawn(w, species('Cuckoo', `
      feel fertile → lay
      touch egg → bite                  only when young
      always → wander (weak)`, { size: 0.7 }, { breed: { way: 'alone' }, grown: 5000 }), { x: host.x + 1, y: host.y, energy: 0.9 }); run(w, 3); w.creatures = w.creatures.filter((c) => c !== cu); run(w, 293); return w.creatures.filter((c) => c.kind === 'Host').length - 1; } });

const NESTER = `
    Signals
      Nest: a mark that lasts
    always → mark "Nest"
    touch an egg to carry → tend
    always → hold still`;
entry({ name: 'Laying in another\'s nest', from: YOUNG, unit: 'its young hatched in 700 beats of frost, from two that lay', atLeast: 8,
  says: 'It follows the nest scent of another kind to the nest and lays there. The owner tends what it finds, and the eggs lie safe from the frost',
  text: `
    smell a stranger's "Nest" → approach (strong)    only when fertile
    touch a nest → lay
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'laying where it stands': `
    feel fertile → lay
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'The atlas says "approach, lay". A scent does not say where the nest is closely enough to lay in it (with many marks it is at full strength 50 away), so the laying is tied to touching the nest, which is a word. Whose mark it is can now be read, so it is tested as its text and no longer through a brain given in the rig\'s own form',
  // a frost by day. An animal of another kind sits on a nest, marking it and tending any egg it touches
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.frost(true); w.region('made', 'a nest', 100, 100, 4, { by: 'Owner' }); spawn(w, species('Owner', NESTER, { scent: true }), { x: 100, y: 100, energy: 1 }); w.patch('plant', 100, 100, 70, { cap: 24, rate: 0.3, wear: 0 });
    const kind = species('Cuckoo', text, {}, { breed: { way: 'alone' }, grown: 5000 }); for (let i = 0; i < 2; i++) { const a = w.rnd() * TAU; spawn(w, kind, { x: 100 + Math.cos(a) * 45, y: 100 + Math.sin(a) * 45, energy: 0.9 }); } return hatched(w, 'Cuckoo', 700); } });
};
