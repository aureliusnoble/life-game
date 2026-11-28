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
entry({ name: 'Night habits', from: YEAR, unit: 'beats lived of 1200 (three nights and days), mean of four', atLeast: 1100,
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
  note: 'Fails as written, for a reason in the rig: "see cover → approach" stops about 2.4 short of the edge of the cover (approach stops on arrival, and arrival is measured to the edge of a place). The animal is under cover on a fifth of the beats of the day and stands outside it the rest. With one more row, "see darker → approach (strong), only when light", it is under cover and resting on 97 beats in 100 of the day and lives 1170 beats, against 1007 and 1013 for the two plainer versions. Also: under cover by day a creature feels dark (the light there is 0.35), so "only when dark" does not mean night; "rest" had to be tied to "a little light" for the same reason',
  // three nights and days with the clock running, from nightfall. Five patches of cover among the food, and two hunters that hunt by eye
  run: (text, s) => { const w = new World(300, s, { t0: 224 }); for (let i = 0; i < 5; i++) w.region('shelter', 'cover', 150 + Math.cos(i * TAU / 5) * 45, 150 + Math.sin(i * TAU / 5) * 45, 14); w.patch('plant', 150, 150, 75, { cap: 24, rate: 0.2, wear: 0 });
    const cs = [0, 1, 2, 3].map(() => spawn(w, species('Forager', text), { x: 100 + w.rnd() * 100, y: 100 + w.rnd() * 100, energy: 0.7 })); for (let h = 0; h < 2; h++) spawn(w, species('Hunter', HUNTER, hunterSheet), { x: 30 + h * 240, y: 30 + h * 240, energy: 0.9 }); return hunted(w, cs, 1200); } });

entry({ name: 'Shared roosts', from: YEAR, unit: 'the most resting within 20 of one of them at noon on the fourth day, of six', atLeast: 4,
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
  note: 'The atlas says "resting → mark". There is no feeling for "I am resting", so resting and marking hang on one mood, Sleepy, which light raises slowly: that gives each animal about sixty beats after daybreak to walk to the scent before it lies down. Each keeps to a roost from day to day, and roosts within smell of each other merge, but six scattered over wide ground are still in two or three roosts on the sixth day (3.3 together, against 2.7 with no marks). Without scent glands a mark reaches 40 and the result is weaker (2.6 against 2.3 on the fourth day)',
  // six scattered over wide ground with food everywhere, through three days and nights
  run: (text, s) => { const w = new World(240, s, {}); w.patch('plant', 120, 120, 110, { cap: 30, rate: 0.2, wear: 0 }); const cs = [0, 1, 2, 3, 4, 5].map(() => spawn(w, species('Rooster', text, { scent: true }), { x: 30 + w.rnd() * 180, y: 30 + w.rnd() * 180, energy: 0.7 })); run(w, 1300);
    return Math.max(...cs.map((c) => cs.filter((o) => o.alive && c.alive && w.off(c, o)[2] < 20 && o.resting > 0).length)); } });

entry({ name: 'Winter sleep', from: YEAR, unit: 'beats lived of 4000 in a winter of hard frost with nothing to eat, mean of four', atLeast: 3500,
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
  note: 'Fails as written for the same reason as Night habits: "see cover → approach" stops short of the edge, so it is never covered and never rests (2272 beats). With "see darker → approach (strong), only when cold" added it goes in, rests and lives the 4000 beats. But so does the plainer animal that rests in the open: resting heals by day more than the frost takes by night (0.004 a beat against 0.006 on fewer beats), and cover saves it no food. So cover adds nothing this count can show; resting is what pays (4000 against 1662)',
  // a winter of frost, day and night, no food, four patches of cover
  run: (text, s) => { const w = new World(200, s, { season: 'winter' }); w.frost(true); for (const [x, y] of [[50, 50], [150, 50], [50, 150], [150, 150]]) w.region('shelter', 'cover', x, y, 14);
    const cs = [0, 1, 2, 3].map(() => spawn(w, species('Sleeper', text, { fat: 0.5 }), { x: 40 + w.rnd() * 120, y: 40 + w.rnd() * 120, energy: 0.9 })); return hunted(w, cs, 4000); } });

entry({ name: 'Basking', from: YEAR, unit: 'beats lived of 2500 on a frosty day that does not end, with nothing to eat', atLeast: 1500,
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
  says: 'When they are cold they come together and stand touching, and the huddle lives through a night that kills one alone',
  text: `
    see my group → approach             only when cold
    feel cold → hold still
    always → wander (weak)`,
  plainer: { 'each on its own': `
    always → wander (weak)`, 'holding still when cold, apart': `
    feel cold → hold still
    always → wander (weak)` },
  note: 'A narrow setting. On a dark night a plain eye sees 7, so they have to begin the night within a few steps of each other, already cold from a frosty day. Run instead over five frosty nights and days by the clock, from scattered within 60, it fails (1.2 of six alive, against 0): by day the huddle warms them until they no longer feel cold and they wander apart, and at night they cannot see each other to gather again. "Hold still" scales with how cold it is: at the coldest it stops all movement, so one that is alone and freezing cannot walk to the others',
  // a night of hard frost that does not end, open ground, no food. The six begin within a few steps of each other, cold from the day
  run: (text, s) => { const w = new World(120, s, { light: 0.15, season: 'winter' }); w.frost(true); const cs = [0, 1, 2, 3, 4, 5].map(() => spawn(w, species('Huddler', text), { x: 55 + w.rnd() * 10, y: 55 + w.rnd() * 10, energy: 1 })); cs.forEach((c) => { c.heat = -0.5; }); run(w, 900); return cs.filter((c) => c.alive).length; } });

entry({ name: 'Breeding all at once', from: YEAR, unit: 'the most that lay within the same 40 beats, of six, between beats 2400 and 3000', atLeast: 5,
  says: 'Each has a slow rhythm of its own and lays only at its peak. Each hurries when it sees another showing, until all of them lay in the same few moments',
  text: `
    Mood
      Ready: Rhythm 600
    always → show "ready"                          only when Ready
    feel fertile → lay                             only when Ready
    see my kind showing → hurry Ready (quickly)    not when Ready
    smell plant → approach                         only when a little hungry
    touch plant → bite
    always → wander (weak)`,
  plainer: { 'each in its own time': `
    Mood
      Ready: Rhythm 600
    always → show "ready"                          only when Ready
    feel fertile → lay                             only when Ready
    smell plant → approach                         only when a little hungry
    touch plant → bite
    always → wander (weak)`, 'laying whenever it can': `
    feel fertile → lay
    smell plant → approach                         only when a little hungry
    touch plant → bite
    always → wander (weak)` },
  note: 'Fails: the rhythms do not come together. Hurrying as the atlas and the Flashing recipe write it ("see my kind showing → hurry, not when Ready") gives the same push to the one behind before it comes on and to the one ahead after it goes off, so a gap is not closed. Six animals standing within 20 of each other with eyes on stalks, rhythm 120: their rhythms are 0.42 together at 500 beats (1 is all together), 0.61 at 2000 and 0.45 at 3000. With the rhythms apart, laying is no more bunched than chance. Run with one egg-eater about, as many young hatch one way as another (79, 74 and 87 of about 115 eggs): an egg-eater in the rig is never full, so there is nothing for a glut of eggs to swamp',
  // six that lay without a mate, each starting at its own point between clutches, with plenty of food. Eggs wait for spring, so that the count is of laying alone
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Layer', text, {}, { breed: { way: 'alone', hatch: 'wait for a season' } }), cs = []; for (let i = 0; i < 6; i++) { const c = spawn(w, kind, { x: 40 + w.rnd() * 80, y: 40 + w.rnd() * 80, energy: 0.9 }); c.nextLay = Math.floor(w.rnd() * 300); cs.push(c); }
    w.patch('plant', 80, 80, 60, { cap: 30, rate: 0.3, wear: 0 }); const times = [], last = cs.map(() => 0); for (let i = 0; i < 3000; i++) { step(w); cs.forEach((c, j) => { if (c.laid !== last[j]) { last[j] = c.laid; if (i >= 2400) times.push([i, j]); } }); }
    let best = 0; for (const [t] of times) best = Math.max(best, new Set(times.filter(([u]) => u >= t && u < t + 40).map(([, j]) => j)).size); return best; } });

// ---------------------------------------------------------------- Breeding
entry({ name: 'Finding mates', from: BREED, unit: 'matings in 1200 beats, two females and two males scattered over wide country', atLeast: 3,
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
  note: 'Written with the call. The atlas also offers a mark ("call or mark; hear or smell it"); that version was not run',
  run: (text, s) => { const w = new World(500, s, { light: 1 }), kind = species('Caller', text, { voice: 1 }, { grown: 5000 }); w.patch('plant', 250, 250, 240, { cap: 60, rate: 0.5, wear: 0 });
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
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Gifter', text, {}, { grown: 5000 }), rival = species('Gifter', `
      see female → approach
      touch female → mate` + FEED, {}, { grown: 5000 }); w.patch('plant', 100, 100, 80, { cap: 30, rate: 0.3, wear: 0 });
    const fs = [0, 1].map(() => spawn(w, kind, { sex: 'female', energy: 0.9, x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 })); for (let i = 0; i < 2; i++) { spawn(w, kind, { sex: 'male', tag: 'giver', energy: 0.9, x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 }); spawn(w, rival, { sex: 'male', tag: 'rival', energy: 0.9, x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80 }); }
    const ms = matings(w, fs, 1500); return ms.length ? 100 * ms.filter((m) => m.m && m.m.tag === 'giver').length / ms.length : 0; } });

entry({ name: 'Contests', from: BREED, unit: 'matings that go to the bigger males, in a hundred (none if there are no matings)', atLeast: 80,
  says: 'A male that sees a bigger one of its kind gives way. A male that sees a smaller one goes at it and shows a threat. The bigger males end up with the females, and nobody is bitten',
  text: `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see bigger than me → move away (strong)
      see smaller than me → approach
      see smaller than me → show "threat" (strong)
      see female → approach
      touch female → mate`,
  plainer: { 'no contest': `
    smell plant → approach              only when a little hungry
    touch plant → bite
    always → wander (weak)
    Female
      touch male → mate
      feel gravid → lay
    Male
      see female → approach
      touch female → mate` },
  note: 'The atlas says "see bigger male" and "see smaller male". A notice takes one kind of thing, so "bigger" and "male" cannot both be said: written with "bigger than me" and "smaller than me" in the male\'s block, which also take in females and young. Here that is harmless, because the females are no bigger than the small males. Grown males of one species are all one size in the rig, so the bigger males are a second form of the species (size 1.3). The display itself does nothing: it is the smaller male\'s own rule that moves it away',
  // two females, two big males (a form with a bigger body) and two small ones
  run: (text, s) => { const w = new World(200, s, { light: 1 }), kind = species('Rival', text, {}, { grown: 5000, forms: { big: { sheet: { size: 1.3 } } } }); w.patch('plant', 100, 100, 80, { cap: 30, rate: 0.3, wear: 0 }); const at = () => ({ x: 60 + w.rnd() * 80, y: 60 + w.rnd() * 80, energy: 0.9 });
    const fs = [0, 1].map(() => spawn(w, kind, Object.assign(at(), { sex: 'female' }))); for (let i = 0; i < 2; i++) { spawn(w, kind, Object.assign(at(), { sex: 'male', form: 'big', tag: 'big' })); spawn(w, kind, Object.assign(at(), { sex: 'male', tag: 'small' })); }
    const ms = matings(w, fs, 1500); return ms.length ? 100 * ms.filter((m) => m.m && m.m.tag === 'big').length / ms.length : 0; } });

entry({ name: 'Gathering to display', from: BREED, unit: 'matings in 1500 beats, four males and three females scattered over wide country', atLeast: 6,
  says: 'Males call, and go to where other males are calling, until they are displaying side by side. Females go to where several males are showing, and mate there',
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
      see a few male showing → approach      only when fertile
      touch male → mate
      feel gravid → lay`,
  plainer: { 'no gathering: each male shows where he is, and goes to any female he sees': `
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
      feel gravid → lay` },
  run: (text, s) => { const w = new World(400, s, { light: 1 }), kind = species('Dancer', text, { voice: 1 }, { grown: 5000 }); w.patch('plant', 200, 200, 190, { cap: 50, rate: 0.5, wear: 0 });
    const fs = [0, 1, 2].map(() => spawn(w, kind, { sex: 'female', energy: 0.9 })); [0, 1, 2, 3].forEach(() => spawn(w, kind, { sex: 'male', energy: 0.9 })); return matings(w, fs, 1500).length; } });

entry({ name: 'Hanging about a displayer', from: BREED, unit: 'matings the two that do not display get in 1500 beats', atLeast: 2,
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
  note: 'The program is the page of the male that does not display. The displaying male and the females are of the same kind, with pages of their own, given in the setting',
  // one male that stands and shows, three females that go to a male they see showing, and two males that do not show
  run: (text, s) => { const w = new World(300, s, { light: 1 }), more = { grown: 5000 }, shower = species('Kind', `
      feel fertile → show "red"
      touch female → mate
      always → hold still`, {}, more), hen = species('Kind', `
      see male showing → approach       only when fertile
      touch male → mate
      feel gravid → lay` + FEED, {}, more), sat = species('Kind', text, {}, more); w.patch('plant', 150, 150, 140, { cap: 40, rate: 0.5, wear: 0 });
    spawn(w, shower, { sex: 'male', x: 150, y: 150, energy: 1, tag: 'shower' }); const fs = [0, 1, 2].map(() => spawn(w, hen, { sex: 'female', energy: 0.9 })); [0, 1].forEach(() => spawn(w, sat, { sex: 'male', energy: 0.9, tag: 'quiet' }));
    return matings(w, fs, 1500).filter((m) => m.m && m.m.tag === 'quiet').length; } });

entry({ name: 'Guarding a mate', from: BREED, unit: 'of her matings after the first, those with her first mate, in a hundred (none if she mates fewer than three times)', atLeast: 80,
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
      near male → show "threat"                  only when Mate
      see male showing "threat" → move away (strong)`,
  plainer: { 'no guarding': `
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
  run: (text, s) => { const w = new World(240, s, { light: 1 }), kind = species('Guard', text, {}, { grown: 5000 }); w.patch('plant', 120, 120, 100, { cap: 30, rate: 0.3, wear: 0 }); const at = () => ({ x: 80 + w.rnd() * 80, y: 80 + w.rnd() * 80, energy: 0.9 });
    const f = spawn(w, kind, Object.assign(at(), { sex: 'female' })); [0, 1, 2].forEach(() => spawn(w, kind, Object.assign(at(), { sex: 'male' }))); const ms = matings(w, [f], 3000); return ms.length < 3 ? 0 : 100 * ms.slice(1).filter((m) => m.m === ms[0].m).length / (ms.length - 1); } });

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
  run: (text, s) => { const w = new World(500, s, { light: 1, torus: true }), kind = species('Pair', text, {}, { grown: 5000 }); w.patch('plant', 250, 250, 350, { cap: 80, rate: 0.5, wear: 0 }); const fs = [];
    for (const [x, y] of [[125, 125], [375, 375]]) { fs.push(spawn(w, kind, { sex: 'female', x, y, energy: 0.9 })); spawn(w, kind, { sex: 'male', x: x + 6, y, energy: 0.9 }); } return matings(w, fs, 2400).length; } });

entry({ name: 'Breeding alone', from: BREED, unit: 'more of them after 1500 beats, from one founder', atLeast: 10,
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
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Lone', text, {}, { breed: { way: 'alone' }, grown: 300 }); w.patch('plant', 80, 80, 60, { cap: 30, rate: 0.3, wear: 0 }); spawn(w, kind, { x: 80, y: 80, energy: 0.9 }); run(w, 1500);
    return w.creatures.filter((c) => c.kind === 'Lone').length + w.items.filter((x) => x.kind === 'egg').length - 1; } });

entry({ name: 'A last effort', from: BREED, unit: 'eggs laid in 1500 beats by three old ones and three in their prime, in poor country', atLeast: 12,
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
  note: 'The atlas says "even when hungry". In the rig a creature is fertile only with more than half its store, and hungry only with less than half, so it is never both; written with "a little hungry" (less than three quarters), which leaves a band where the rule can act',
  // poor country: little food. Three in their prime and three already old, which die off through the run
  run: (text, s) => { const w = new World(160, s, { light: 1 }), kind = species('Elder', text, {}, { breed: { way: 'alone', hatch: 'wait for a season' }, grown: 300, old: 3000 }); w.patch('plant', 80, 80, 60, { cap: 6, rate: 0.03, wear: 0 });
    const cs = [0, 1, 2, 3, 4, 5].map((i) => spawn(w, kind, { x: 40 + w.rnd() * 80, y: 40 + w.rnd() * 80, energy: 0.6, age: i < 3 ? 3100 : 300 })); run(w, 1500); return cs.reduce((a, c) => a + c.laid, 0); } });
};
