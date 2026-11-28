// The twenty preset species of design/presets.md, section 3. See ../library.js for the form of an entry.
// Each is the whole brain of one preset, on the body the species sheet gives it (SHEET.PRESETS), in the kind of place presets.md puts it in.
// The plainer version is the same body with only "eat what it touches, wander", and breeding where the count is young.
// Where presets.md gives a preset a neighbour (its prey, its hunter, its host), the neighbour is that preset's body with a simple brain.
const S = require('../../rig/script.js');
module.exports = ({ entry, species, World, spawn, step, run, hunted, TAU, SHEET, MIND, SENSES }) => {
const FROM = 'presets.md, section 3';
// a text as it is written here, with the indent of its first line taken off, so that only the rows of a block (Female, Male, a form) are indented
const d = (s) => { const lines = s.split('\n').filter((l) => l.trim()), n = Math.min(...lines.map((l) => /^ */.exec(l)[0].length)); return lines.map((l) => l.slice(n)).join('\n'); };
const preset = (name, text, more) => species(name, typeof text === 'string' ? d(text) : text, SHEET.PRESETS[name], more);
const count = (w, kind) => w.creatures.filter((c) => c.kind === kind).length, eggs = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;
// the reader cannot take two settings in one pair of brackets, or the reach word "feel" (see `gap`). This reads such rows by a way round and sets what was lost on the instinct
const SET = { weak: ['str', 'weak'], strong: ['str', 'strong'], creeping: ['pace', 'creep'], sprinting: ['pace', 'sprint'], quickly: ['speed', 'quickly'], slowly: ['speed', 'slowly'], close: ['dist', 'close'], mid: ['dist', 'mid'], far: ['dist', 'far'], 'far apart': ['dist', 'far'], tight: ['turn', 'tight'], wide: ['turn', 'wide'], medium: ['turn', 'medium'] };
const FELT = /^(\s*)feel (movement|female|male|my kind|creature|smaller creature|bigger creature)\b/;
const read = (text) => { const more = [], felt = []; let k = 0; const one = d(text).split('\n').map((line0) => { if (!line0.includes('→')) return line0; const at = k++, line = FELT.test(line0) ? (felt.push(at), line0.replace(FELT, '$1see $2')) : line0, m = /\(([^)]*,[^)]*)\)/.exec(line); if (!m) return line; const ps = m[1].split(',').map((x) => x.trim()); more.push([at, ps.slice(1)]); return line.replace(m[0], '(' + ps[0] + ')'); }).join('\n'), brain = S.brainOf(one);
  for (const [at, ps] of more) for (const p of ps) { if (!SET[p]) throw new Error('not a setting: ' + p); brain.instincts[at][SET[p][0]] = SET[p][1]; } for (const at of felt) { const ins = brain.instincts[at]; ins.when = ins.when.replace(/^see /, 'feel '); ins.n = SENSES.parse(ins.when); } return brain; };
const FEEL = 'The reader takes every "feel …" as a feeling, so the reach word "feel" (the side line) cannot be written: "feel movement" is read as a feeling called movement, which is never true, and nothing reports it. The text is as the document writes it';
const TWO = 'The reader cannot take two settings in one pair of brackets, such as "(strong, sprinting)": it takes the comma away before it splits them. The text is as the document writes it';

// ---------------- simple brains for neighbours: another preset's body, doing no more than its part in the scene
// prey that grazes, runs from what it sees that is bigger, and bolts when bitten
const PREY = `
    Mood
      Scared: lingers a long time
    see bigger creature → move away (sprinting)
    just bitten → raise Scared (quickly)
    feel Scared → wander (sprinting)
    smell plant → approach
    touch plant → bite
    always → wander (weak)`;
// who killed what, and what a creature has just eaten
const killsBy = (w, kind) => w.log.kills.filter((k) => k.by === kind).length;

const meals = (cs) => cs.reduce((a, c) => a + c.meals, 0);
// a small animal that goes for eggs; one that goes for anything bigger and bites it; one that picks food up and carries it about
const EGGER = `
    see egg → approach
    touch egg → bite
    always → wander (weak)`;
const CLINGER = `
    see bigger creature → approach
    touch bigger creature → bite
    always → wander (weak)`;
const BITER = `
    touch smaller creature → bite (strong)
    always → wander (weak)`;
const CARRIER = `
    see food to carry → approach          not when carrying
    touch food to carry → grab            not when carrying
    always → wander (weak)`;
// a host that lays in its nest, stays by it and feeds whatever begs there
const HOST = `
    touch a nest → lay
    see a nest → stay near (close)        not when hungry
    feel hungry → show "beg"              only when young
    see display beg → approach            not when hungry
    touch display beg → give              not when hungry
    smell plant → approach                only when hungry
    touch plant → bite
    always → wander (weak)`;
// a shore: a sea that comes and goes over the flat twice a day, leaving food at its edge as it falls and taking back what it covers
const shore = (w, rate) => { w.tidal = true; const sea = w.region('water', 'shallows', 120, -150, 260, { tidal: true }), edge = (x) => -150 + Math.sqrt(Math.max(0, w.rOf(sea) ** 2 - (x - 120) ** 2));
  return () => { if (!w.tideRising) { if (w.rnd() < rate) { const x = 20 + w.rnd() * 200; w.item('plant', x, edge(x) + 2, { type: 'worm', tide: true, left: 0.4 }); } } else for (const it of w.items.slice()) if (it.tide && !it.held && w.waterAt(it.x, it.y)) w.take(it); }; };

// ---------------- foragers and farmers
entry({ name: 'Nubbins', from: FROM, unit: 'Nubbins and eggs after 1600 beats, from 7; the queen dies at beat 300', atLeast: 12,
  says: 'Workers scrape lichen and carry it to the queen in the crevice, who lays. Guards sting whatever comes near. When she dies her mark fades, one worker slowly becomes a queen, a male finds her, and the laying begins again',
  text: d(`
    Moods
      Heir: For life queen, lingers until calmed
    Signals
      Queen: a mark that fades soon
    smell plant → approach                                only when a little hungry
    touch plant → bite
    smell "Queen" → calm Heir (quickly)
    smell no my kind's mark Queen → raise Heir (slowly)   only when sometimes
    always → mark "Queen"                                 only when Heir
    touch form queen → give                               not when hungry
    see a crevice → stay near                             not when a little hungry
    always → wander (weak)
    Queen
      always → mark "Queen"
      always → lay
      touch male → mate                                   only when fertile
    Male
      see form queen → approach                           only when fertile
      touch form queen → mate                             only when fertile
    Guard
      near creature → approach (sprinting)
      touch creature → sting
      touch creature → bite`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    always → lay
    always → wander` },
  note: 'The setting kills the queen at beat 300, in both versions. The egg raider is one Fidget. The sheet has no scent gland, so the queen mark is an ordinary mark; it is set to fade soon, or the colony would not know she was gone for 900 beats.',
  // bare rock with a crevice, lichen round it, a colony with a mated queen, a male, four workers and a guard, and one Fidget after the eggs
  run: (text, s) => { const w = new World(160, s, { light: 1, ground: 'rock' }); w.region('shelter', 'a crevice', 80, 80, 8, { maxSize: 0.9 }); for (const [x, y] of [[60, 70], [100, 70], [80, 105]]) w.patch('lichen', x, y, 12, { cap: 5, rate: 0.04, wear: 0 });
    const sp = preset('Nubbins', text, { grown: 300, breed: { way: 'one breeder with helpers', breeder: 'queen', mating: 'once and lay for life', mix: { male: 0.15, forms: { guard: 0.2 } } }, forms: { queen: { sheet: { brood: 0.6 } }, guard: { sheet: { sting: 'front' } } } });
    const q = spawn(w, sp, { x: 80, y: 80, sex: 'female', form: 'queen', energy: 0.8 }); q.mated = 1; spawn(w, sp, { x: 84, y: 80, sex: 'male' }); for (let i = 0; i < 4; i++) spawn(w, sp, { x: 74 + i * 4, y: 84, sex: 'female' }); spawn(w, sp, { x: 80, y: 76, sex: 'female', form: 'guard' }); spawn(w, preset('Fidgets', EGGER), { x: 30, y: 30 });
    for (let i = 0; i < 1600; i++) { if (i === 300 && q.alive) MIND.die(w, q, null); step(w); } return count(w, 'Nubbins') + eggs(w, 'Nubbins'); } });

entry({ name: 'Lollops', from: FROM, unit: 'Lollops alive on the winter ground after 1400 beats, of a herd of 6', atLeast: 4,
  says: 'The herd grazes together. When winter comes the two elders set off for the ground they remember and the rest go where the oldest in sight goes. One that is clung to rolls on its back and crushes what holds it',
  text: d(`
    Mood
      Winter: Place, lingers until calmed
    smell plant → approach                         only when a little hungry
    touch plant → bite
    touch plant → raise Winter (quickly)           only when winter, only when young
    my Winter place → approach                     only when winter
    see the oldest my kind → stay near (close)
    see the oldest my kind → go the same way
    feel clung to → roll
    see my kind → approach                         only when fertile
    touch my kind → mate                           only when fertile
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    always → wander` },
  note: 'Fails as run: 3.2 of 6 reach the winter ground, against 4 set beforehand and none of the plainer herd. The elders go and the Fidgets that cling are crushed, but in most runs one or two followers lose sight of the elders and stay behind. A year is too long to run, so the setting gives the two elders their memory of the winter ground and turns summer to winter at beat 300. The route is learned by feeding there when young, which the run is too short to show. Young are kept inside until born by the species setting; none is born in the run. The clingers are two Fidgets on the way.',
  // summer grazing in the west, the winter ground far to the east and out of sight, and two Fidgets between them
  run: (text, s) => { const w = new World(400, s, { light: 1, season: 'summer' }), food = { cap: 14, rate: 0.2, wear: 0, more: { bulky: true } }; w.patch('grass', 80, 200, 40, Object.assign({ season: 'summer' }, food)); w.patch('grass', 320, 200, 40, Object.assign({ season: 'winter' }, food));
    const sp = preset('Lollops', text, { breed: { where: 'kept inside until they hatch', eggs: 'a few large' } }), hs = []; for (let i = 0; i < 6; i++) { const c = spawn(w, sp, { x: 65 + (i % 3) * 15, y: 190 + Math.floor(i / 3) * 20, energy: 0.6, age: i < 2 ? 3000 + i * 500 : 800 + i * 10 }); if (i < 2 && 'Winter' in c.moods) { c.moods.Winter = 1; c.on.Winter = true; c.places.Winter = { x: 320, y: 200 }; } hs.push(c); }
    for (const [x, y] of [[170, 195], [230, 205]]) spawn(w, preset('Fidgets', CLINGER), { x, y }); for (let i = 0; i < 1400; i++) { if (i === 300) w.fixedSeason = 'winter'; step(w); } return hs.filter((c) => c.alive && w.off(c, { x: 320, y: 200 })[2] < 45).length; } });

entry({ name: 'Frizzles', from: FROM, unit: 'Frizzles and eggs after 1500 beats, from 4; a fire burns a far patch of heath at the start', atLeast: 10,
  says: 'They smell smoke and go toward it, keep back from the flames, wait on the burnt ground, and are there when the new growth seeds. Then they breed fast. From anything big they dig in and hide',
  text: d(`
    Mood
      Scared: lingers a while
    smell seed → approach                       only when a little hungry
    touch seed → bite
    smell smoke → approach (strong)
    see fire → move away (strong)
    see burnt ground → approach
    see new growth → approach
    see bigger creature → raise Scared (quickly)
    feel Scared → dig                           not when covered
    feel covered → hide                         only when Scared
    see my kind → approach                      only when fertile
    touch my kind → mate                        only when fertile
    feel gravid → lay
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch seed → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'New growth grows nothing by itself in the rig, so the setting seeds the burnt patch when it comes back. No hunter is in this setting, so the rows for burrowing are written and do not run; spikes are the body\'s.',
  // two patches of heath far apart: the Frizzles start on one with a little seed, and the other burns at the start and seeds heavily when it grows back
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'bare ground' }), heath = w.region('ground', 'scrub', 230, 150, 34); w.region('ground', 'scrub', 70, 150, 34); w.patch('seed', 70, 150, 34, { kind: 'seed', cap: 3, rate: 0.004, wear: 0 });
    const sp = preset('Frizzles', text, { grown: 300 }); for (let i = 0; i < 4; i++) spawn(w, sp, { x: 60 + i * 6, y: 150, sex: i % 2 ? 'male' : 'female', energy: 0.6 }); step(w); w.burn(230, 150, 250); let sown = false; /* the fire starts on the second beat: ground burnt on beat 0 is not counted as burnt by the rig */
    for (let i = 1; i < 1500; i++) { if (!sown && heath.regrown) { sown = true; w.patch('seed', 230, 150, 30, { kind: 'seed', cap: 10, rate: 0.1, wear: 0 }); } step(w); } return count(w, 'Frizzles') + eggs(w, 'Frizzles'); } });

// a Glump with a simple brain: it goes for whatever it feels moving, and bites what it touches
const GLUMP = `
    feel movement → approach (sprinting)
    touch smaller creature → bite (strong)
    touch meat → bite
    always → wander (weak)`;
entry({ name: 'Glimps', from: FROM, unit: 'Glimps, young and eggs after three days, from 6, with a Glump in the lake', atLeast: 8,
  says: 'A shoal that grazes weed by day, freezes when something big is in sight and all night long, bolts only when bitten, and spawns together at dusk',
  text: d(`
    Moods
      Wary: lingers briefly
      Scared: lingers a while
      Spawning: Catching, lingers a long time
    see plant → approach                      only when a little hungry
    touch plant → bite
    see my group → stay near
    see my kind → keep apart (close)
    see my group → go the same way
    see bigger creature → raise Wary (quickly)
    feel Wary → hold still (strong)           not when Scared
    feel night → hold still                   not when Scared
    just bitten → raise Scared (quickly)
    feel Scared → wander (sprinting)
    feel dusk → raise Spawning (quickly)      only when fertile
    see my kind → approach                    only when Spawning
    touch my kind → mate                      only when Spawning
    feel gravid → lay                         only when night
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The Glump is given its side line in the rig\'s own form, since the reader cannot write the reach word "feel". What pays here is keeping still: the Glump has no eyes and feels only what moves. Spawning together at dusk is there to be seen and is not shown to pay by itself; nothing in this lake eats eggs. "The same night" is every dusk on which any of them is ready, since the rig has no rarer cue they could share.',
  // a deep lake with beds of coarse weed, through three days and nights, and one Glump that hunts by feeling movement
  run: (text, s) => { const w = new World(150, s, {}); w.region('water', 'deep water', 75, 75, 400); for (const [x, y] of [[40, 45], [110, 50], [75, 115]]) w.patch('weed', x, y, 20, { cap: 6, rate: 0.03, wear: 0, more: { bulky: true } });
    const sp = preset('Glimps', text, { breed: { way: 'both sexes in one' }, grown: 300 }); for (let i = 0; i < 6; i++) spawn(w, sp, { x: 60 + w.rnd() * 30, y: 55 + w.rnd() * 30, energy: 0.7 });
    spawn(w, preset('Glumps', read(GLUMP)), { x: 125, y: 125, energy: 0.6 }); run(w, 1200); return count(w, 'Glimps') + eggs(w, 'Glimps'); } });

entry({ name: 'Scrumps', from: FROM, unit: 'bites the pair eat in a winter of 1200 beats with nothing left on the ground', atLeast: 3,
  says: 'In autumn the pair fill their pouches under the seed tree and empty them in the larder, over and over. In winter each goes back to the larder when it is hungry. Seed left lying there long enough has sprouted, and they eat that too',
  text: d(`
    Moods
      Larder: Place, lingers until calmed
      Mate: Bond, lingers until calmed
    Signals
      Mine: a mark that lasts
    touch a larder → raise Larder (quickly)
    smell fallen seed → approach                not when very carrying
    touch fallen seed → grab                    only when autumn, not when very carrying
    my Larder place → approach                  only when very carrying
    see a larder → approach                     only when very carrying
    touch a larder → drop                       only when a little carrying
    my Larder place → approach                  only when hungry, only when winter
    smell seed → approach                       only when hungry
    smell plant → approach                      only when hungry
    touch seed → bite                           only when hungry
    touch plant → bite                          only when hungry
    near my kind → raise Mate (quickly)
    see my Mate one → stay near (far)
    touch my Mate one → mate                    only when fertile
    feel gravid → lay
    always → mark "Mine"                        only when sometimes
    smell another home's mark Mine → move away
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch seed → bite
    touch plant → bite
    always → wander` },
  note: 'It goes to the larder it can see as well as to the place it remembers: approach to a remembered place stops a few steps short of it, out of touch of the larder. The larder is given by the setting. The setting clears fallen seed from the ground when winter comes, in both versions. No second pair is here, so the territory rows are written and do not run. "Ripens" is what the rig does to dropped seed: after 400 beats it sprouts into a plant worth twice as much.',
  // a larder, a tree that drops seed through a short autumn, then winter
  run: (text, s) => { const w = new World(200, s, { light: 1, season: 'autumn' }); w.region('made', 'a larder', 70, 100, 7); w.patch('seed', 120, 100, 14, { kind: 'seed', cap: 8, rate: 0.08, wear: 0, season: 'autumn', more: { left: 0.5 } });
    const sp = preset('Scrumps', text), ab = [spawn(w, sp, { x: 68, y: 100, sex: 'female', home: 1, energy: 0.6 }), spawn(w, sp, { x: 72, y: 100, sex: 'male', home: 1, energy: 0.6 })]; let m0 = 0;
    for (let i = 0; i < 1700; i++) { if (i === 500) { w.fixedSeason = 'winter'; for (const it of w.items.slice()) if (it.kind === 'seed' && !it.sprout && !it.held) w.take(it); m0 = meals(ab); } step(w); } return meals(ab) - m0; } });

entry({ name: 'Sippets', from: FROM, unit: 'young alive 500 beats into spring, from 6 adults at the end of autumn', atLeast: 4,
  says: 'In the last of the autumn they sip, pair, and each mother goes in under cover, lays everything she has and dies. The frost takes what is in the open. In spring the eggs hatch and the young find the first flowers',
  text: d(`
    see plant → approach                    only when a little hungry
    touch plant → bite
    see my kind → approach                  only when fertile
    touch my kind → mate                    only when fertile
    see cover → approach (strong)           only when gravid
    see darker → approach                   only when gravid
    feel covered → lay                      only when gravid
    just tended → give
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The row that goes toward the dark is there because approach stops at the edge of cover, and an egg laid at the edge freezes. Nothing in the cast tends them, so the row that gives dew is written and does not run. False eyes are the body\'s; no stalker is here. The winter is run in full, with frost.',
  // grass with two patches of cover, flowers in autumn and again in spring, and a whole winter of frost between
  run: (text, s) => { const SPRING = 19200, w = new World(160, s, { t0: 14400 - 500 }), food = { cap: 10, rate: 0.1, wear: 0 }; for (const [x, y] of [[50, 60], [110, 100]]) w.region('shelter', 'cover', x, y, 9); w.patch('flower', 80, 80, 45, Object.assign({ season: 'autumn' }, food)); w.patch('flower', 80, 80, 45, Object.assign({ season: 'spring' }, food));
    const sp = preset('Sippets', text, { grown: 300, breed: { lay: 'once, with everything', cost: 'the mother dies after laying', hatch: 'wait for a season' } }); for (let i = 0; i < 6; i++) spawn(w, sp, { x: 60 + w.rnd() * 40, y: 60 + w.rnd() * 40, sex: i % 2 ? 'male' : 'female', energy: 0.7 });
    while (w.t < SPRING + 500) { if (w.season === 'winter' && !w.freezing) w.frost(true); if (w.season === 'spring' && w.freezing) w.frost(false); step(w); } return count(w, 'Sippets'); } });

entry({ name: 'Pipkins', from: FROM, unit: 'bites eaten by a flock of 6 over five tides', atLeast: 30,
  says: 'The flock works along the edge of the falling tide and picks up what it leaves. One stands watch at a time and would call at anything big. A male ready to breed goes to the sandbar, puffs up and dances, and a female mates only with the one that has charmed her',
  text: d(`
    Mood
      Charmed: Bond, lingers briefly, kicks in high
    Signals
      Alarm: a call heard far
    see food left by the tide → approach
    touch food left by the tide → bite
    see the tide line → go along                         only when tide falling
    see my group → stay near (far)
    see no my kind showing "Watch" → show "Watch"        not when hungry
    see no my kind showing "Watch" → hold still          not when hungry
    see bigger creature → call "Alarm" (strong)
    hear "Alarm" → move away (sprinting)
    always → wander (weak)
    Male
      see sand → approach                                only when fertile
      feel on sand → show "Dance"                        only when fertile
      feel on sand → puff up                             only when fertile
      touch female → mate                                only when fertile
    Female
      see male showing "Dance" → approach                only when fertile
      near male showing "Dance" → raise Charmed (slowly)
      touch my Charmed one → mate                        only when Charmed
      feel gravid → lay`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    always → wander` },
  note: 'Fails as run by one bite: 28.9 against 30 set beforehand, and 10.7 for the plainer flock. One of the six stands watch at a time and does not feed. The sheet gives Pipkins a big voice and no ears, so the sentinel\'s call cannot be heard by its own flock: the row that answers it is written and can never run on this body. No hunter is in the setting. The rig has no way to probe for buried food without claws, so the food lies on the mud. The display ground is written and is not what is counted.',
  // a mud flat that the sea covers and uncovers, a sandbar above high water, and food left at the edge of each falling tide
  run: (text, s) => { const w = new World(240, s, { light: 1, ground: 'mud' }), tide = shore(w, 0.3); w.region('ground', 'sand', 120, 190, 22); const sp = preset('Pipkins', text), ps = []; for (let i = 0; i < 6; i++) ps.push(spawn(w, sp, { x: 80 + i * 16, y: 125, sex: i % 2 ? 'male' : 'female', energy: 0.5 }));
    for (let i = 0; i < 1000; i++) { tide(); step(w); } return meals(ps); } });

entry({ name: 'Splodges', from: FROM, unit: 'young alive after 1500 beats, from two pairs, with two Fibs after the eggs', atLeast: 4,
  says: 'Adults nose out litter on the mud, come to the one pool to lay, and stay about it and go for anything small that comes near. The young have fins, keep to the pool and feed there until they are grown, then walk out on legs',
  text: d(`
    Mood
      Grown: For life adult
    smell plant → approach                         only when a little hungry
    touch plant → bite
    Adult
      see adult → approach                         only when fertile
      touch adult → mate                           only when fertile
      see still water → approach                   only when gravid
      touch still water → lay                      only when gravid
      see still water → stay near                  not when a little hungry
      near smaller creature → approach (sprinting)
      touch smaller creature → bite (strong)
    Young
      see deeper → approach                        not when in water
      feel adult → raise Grown (quickly)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The rig has no form that goes with a stage of life. Every egg is laid as the young form by the brood mix, and growing into the adult form is written with a For life mood raised on coming of age, which is the nearest thing the rig has. The run is too short for a young one to come of age.',
  // a marsh: one pool with food in it, coarse litter on the mud round it, and two Fibs that eat eggs
  run: (text, s) => { const w = new World(200, s, { light: 1, ground: 'mud' }); w.region('water', 'still water', 100, 100, 22, { depth: 0.5 }); w.patch('plant', 100, 100, 18, { cap: 8, rate: 0.06, wear: 0 }); for (const [x, y] of [[50, 60], [150, 60], [100, 160]]) w.patch('litter', x, y, 16, { cap: 5, rate: 0.04, wear: 0, more: { bulky: true } });
    const sp = preset('Splodges', text, { grown: 400, breed: { mix: { male: 0.5, forms: { young: 1 } } }, forms: { young: { sheet: { mover: 'fins', tailFin: true } }, adult: { sheet: {} } } }), fs = []; for (let i = 0; i < 4; i++) fs.push(spawn(w, sp, { x: 70 + i * 20, y: 135, sex: i % 2 ? 'male' : 'female', form: 'adult', energy: 0.8 }));
    for (const [x, y] of [[40, 40], [160, 160]]) spawn(w, preset('Fibs', EGGER), { x, y }); run(w, 1500); return w.creatures.filter((c) => c.kind === 'Splodges' && !fs.includes(c)).length; } });

entry({ name: 'Blibs', from: FROM, unit: 'Blibs after 1500 beats, from 3', atLeast: 6,
  says: 'Eyeless, it feels its way from one piece of food to the next along the shallow edge of a lake, keeps out of the deep, and splits in two when it is full',
  text: d(`
    near plant → approach
    touch plant → bite
    always → lay                           not when a little hungry
    near shallower → approach (strong)     only when out of my depth
    near wetter → approach                 not when in water
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and splitting': `
    touch plant → bite
    always → lay
    always → wander` },
  note: 'The rig has no food that drifts, so "drift-feeder" is played as feeling for food on the bed of the shallows. Its slime is the body\'s and is the same in the plainer version; nothing here tries to cling to it. Without eyes it cannot notice water as a place, so it keeps to the shallows by the direction words, which the rig gives to any body.',
  // a lake that shelves from its edge: food comes up in the shallow ring, and the middle is too deep for a body that cannot swim
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'still water', 100, 100, 60); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; w.patch('plant', 100 + Math.cos(a) * 52, 100 + Math.sin(a) * 52, 6, { cap: 2, rate: 0.004, wear: 0 }); }
    const sp = preset('Blibs', text, { breed: { way: 'splitting' } }); for (let i = 0; i < 3; i++) { const a = (i + 0.5) / 3 * TAU; spawn(w, sp, { x: 100 + Math.cos(a) * 52, y: 100 + Math.sin(a) * 52, energy: 0.6 }); } run(w, 1500); return count(w, 'Blibs'); } });
entry({ name: 'Hobbins', from: FROM, unit: 'bites eaten in a winter of 1200 beats with nothing left on the ground, by three of one home and one of another', atLeast: 4,
  says: 'In autumn they carry seed home from the tree and set it down by the burrow, where it sprouts. They tend what grows and eat only when hungry. One that knows where the seed is stands at the burrow facing it, and another that sees it sets off that way',
  text: d(`
    Moods
      Garden: Place, lingers until calmed
      Found: Place, lingers until calmed
      Sent: lingers a while
    touch a burrow → raise Garden (quickly)
    smell fallen seed → approach                      not when very carrying
    touch fallen seed → grab                          not when very carrying
    touch fallen seed → raise Found (quickly)
    my Found place → approach                         only when autumn, not when a little carrying
    my Garden place → approach                        only when very carrying
    touch my Garden place → drop                      only when a little carrying
    my Garden place → approach                        only when winter
    touch seed → tend                                 not when hungry
    touch plant → tend                                not when hungry
    smell plant → approach                            only when hungry
    touch plant → bite                                only when hungry
    my Found place → show "Found"                     only when touch a burrow
    see my kind showing "Found" → go the same way     not when Found
    see my kind showing "Found" → raise Sent (quickly)   not when Found
    feel Sent → wander (wide)
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch seed → bite
    touch plant → bite
    always → wander` },
  note: 'The burrow is given by the setting, and the garden is the ground beside it. The setting clears fallen seed when winter comes, in both versions. No thief is here, so nothing is guarded: there is no row for it. "With restraint" is only that they eat when hungry and tend when not.',
  // a burrow, a tree that drops seed through a short autumn, then winter
  run: (text, s) => { const w = new World(200, s, { light: 1, season: 'autumn' }); w.region('shelter', 'a burrow', 70, 100, 6); w.patch('seed', 128, 100, 12, { kind: 'seed', cap: 9, rate: 0.1, wear: 0, season: 'autumn', more: { left: 0.5 } });
    const sp = preset('Hobbins', text), hs = [0, 1, 2, 3].map((i) => spawn(w, sp, { x: 66 + i * 3, y: 100 + (i % 2) * 4, home: i < 3 ? 1 : 2, energy: 0.6 })); let m0 = 0;
    for (let i = 0; i < 1700; i++) { if (i === 500) { w.fixedSeason = 'winter'; for (const it of w.items.slice()) if (it.kind === 'seed' && !it.sprout && !it.held) w.take(it); m0 = meals(hs); } step(w); } return meals(hs) - m0; } });

entry({ name: 'Yips', from: FROM, unit: 'Lollops killed by a pack of 5 in 1200 beats, of 3', atLeast: 1,
  says: 'One sees the herd and calls, and the pack comes. Some run straight at the weakest and some cut ahead of it; they hold on to what they touch, kill it and eat together. Only one pair breeds, and the rest feed the young',
  text: d(`
    Moods
      Flanker: Born with 0.5
      Hunting: lingers a while
    Signals
      Prey!: a call heard far
    see bigger creature → raise Hunting (quickly)
    always → call "Prey!"                                       only when Hunting
    hear "Prey!" → approach                                     not when Hunting
    see the weakest bigger creature → approach (sprinting)      not when Flanker
    see the weakest bigger creature → head off (sprinting)      only when Flanker
    touch bigger creature → approach
    touch bigger creature → bite (strong)
    see meat → approach
    touch meat → bite
    see my group → stay near (far)
    touch a young one → give                                    not when hungry
    always → wander (wide)
    Female
      touch male → mate                                         only when fertile
      feel gravid → lay
    Male
      touch female → mate                                       only when fertile`),
  plainer: { 'only biting what it touches and wandering': `
    touch bigger creature → bite
    touch meat → bite
    always → wander` },
  note: 'The prey are Lollops that graze and bolt when bitten. No young are in the run, so the rows for breeding and for feeding young are written and do not run. Whether cutting ahead and choosing the weakest each add anything is not separated here.',
  // open grassland with no edge to it, three Lollops grazing, and the pack some way off
  run: (text, s) => { const w = new World(300, s, { light: 1, torus: true }); w.patch('grass', 200, 200, 60, { cap: 12, rate: 0.1, wear: 0, more: { bulky: true } }); for (let i = 0; i < 3; i++) spawn(w, preset('Lollops', PREY), { x: 180 + i * 20, y: 200, energy: 0.6 });
    const sp = preset('Yips', text, { breed: { way: 'one breeder with helpers', breeder: 'mother' }, forms: { mother: { sheet: {} } } }); for (let i = 0; i < 5; i++) spawn(w, sp, { x: 60 + i * 6, y: 60 + (i % 2) * 6, sex: i % 2 ? 'male' : 'female', form: i === 0 ? 'mother' : null, energy: 0.6 });
    run(w, 1200); return w.log.kills.filter((k) => k.kind === 'Lollops' && k.by === 'Yips').length; } });

// ---------------- hunters
entry({ name: 'Gawps', from: FROM, unit: 'Splodges caught by two Gawps in 1500 beats, of 6', atLeast: 2,
  says: 'It walks to the reeds on the bank, settles a good way from the next Gawp and keeps still. What comes within reach of its tongue is taken, and it moves only to eat what it has killed',
  text: d(`
    see the water's edge → approach              not when on thicket
    see thicket → approach                       not when on thicket
    see my kind → keep apart (far)
    feel on thicket → hold still                 not when see meat, not when near my kind
    touch smaller creature → bite (strong)
    see meat → approach
    touch meat → bite
    always → wander (weak)`),
  plainer: { 'only biting what it touches and wandering': `
    touch smaller creature → bite
    touch meat → bite
    always → wander` },
  note: 'Camouflage on reed works on the ground the rig calls thicket, so the reed bed is thicket. The prey are Splodges that run from any bigger animal they see.',
  // a pond with reed beds along its bank, litter in the reeds that Splodges come for, and open ground behind
  run: (text, s) => { const w = new World(200, s, { light: 1 }); w.region('water', 'still water', 100, 30, 45); for (const a of [0.6, 1.1, 1.57, 2.04, 2.54]) { const x = 100 + Math.cos(a) * 56, y = 30 + Math.sin(a) * 56; w.region('ground', 'thicket', x, y, 15); w.patch('litter', x, y, 12, { cap: 3, rate: 0.02, wear: 0, more: { bulky: true } }); }
    for (let i = 0; i < 6; i++) spawn(w, preset('Splodges', PREY), { x: 30 + w.rnd() * 140, y: 110 + w.rnd() * 70, energy: 0.4 }); const g = preset('Gawps', text); spawn(w, g, { x: 80, y: 170, energy: 0.6 }); spawn(w, g, { x: 120, y: 170, energy: 0.6 }); run(w, 1500); return killsBy(w, 'Gawps'); } });

const GLUMPS = `
    Mood
      Dwarf: For life dwarf
    feel movement → approach (sprinting)
    touch smaller creature → approach
    touch smaller creature → bite (strong)
    touch meat → bite
    feel gravid → lay
    always → wander (weak)
    Female
      touch male showing Feed → give               not when hungry
      touch male → mate                            only when fertile
    Male
      always → raise Dwarf (quickly)
      feel female → approach                       not when clinging
      touch female → cling                         not when clinging
      touch female → mate                          only when fertile
      feel hungry → show "Feed"                    only when clinging`;
entry({ name: 'Glumps', from: FROM, unit: 'Glimps killed in 1500 beats in the dark, of 8, by a female with her male', atLeast: 3,
  says: 'In the dark of the deep the big female turns to whatever she feels moving and runs it down. The tiny male feels her pass, takes hold and rides her from then on; she feeds him when he begs, and they mate where they are',
  text: d(GLUMPS),
  brain: () => read(GLUMPS), gap: FEEL,
  plainer: { 'only biting what it touches, wandering and breeding': `
    touch smaller creature → bite
    touch meat → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The rig has no form that goes with a sex. The founding male is put in the dwarf form by the setting, in both versions; a son is written to turn dwarf by a For life mood that every male raises, which is the nearest thing the rig has. The side line here tells a female from anything else that moves, which the vocabulary document says it cannot. The sheet gives Glumps a glow that the description does not explain, and no row uses it. With no eyes, nose or whiskers a Glump cannot notice the body of what it has killed except by touching it.',
  // the deep, open water where it is always dark: Glimps that wander and feed, and one pair of Glumps
  run: (text, s) => { const w = new World(180, s, { light: 0.15, torus: true }); w.region('water', 'deep water', 90, 90, 400); w.patch('weed', 90, 90, 70, { cap: 10, rate: 0.03, wear: 0, more: { bulky: true } });
    for (let i = 0; i < 8; i++) spawn(w, preset('Glimps', PREY), { energy: 0.6 }); const g = preset('Glumps', text, { forms: { dwarf: { sheet: { size: 0.7, grip: 'suckers', mouth: 'plain', glow: false } } }, breed: { eggs: 'a few large' } });
    spawn(w, g, { x: 80, y: 90, sex: 'female', energy: 0.5 }); spawn(w, g, { x: 100, y: 90, sex: 'male', form: 'dwarf', energy: 0.6 }); run(w, 1500); return killsBy(w, 'Glumps'); } });

entry({ name: 'Snickets', from: FROM, unit: 'small animals brought to the nest alive in 1500 beats of night, of 6 Sippets, three of them half grown', atLeast: 1,
  says: 'In the dark it follows scent up the wind, creeping. On its prey it turns its back and stings, takes up the stung animal and carries it to the nest, and sets it down there for the young to eat',
  text: d(`
    Mood
      Nest: Place, lingers until calmed
    touch a nest → raise Nest (quickly)
    smell smaller creature → approach (creeping)         not when carrying
    see smaller creature → approach                      not when carrying
    touch smaller creature hurt → grab
    touch smaller creature → sting
    touch smaller creature → move away (creeping)        not when carrying
    my Nest place → approach                             only when carrying
    touch my Nest place → drop                           only when carrying
    touch creature → bite                                only when young
    touch meat → bite
    feel light → rest
    always → wander (wide)`),
  plainer: { 'only biting what it touches and wandering': `
    touch smaller creature → bite
    touch meat → bite
    always → wander` },
  note: 'Fails: in no run did a sting land or anything get carried. By the rig\'s rule a body can carry, and calls "smaller", only what is under 0.8 of its own size. A Snicket is 0.82 across, so that is 0.66, and the smallest adults in the cast are 0.67 (Nubbins, Fidgets) and 0.68 (Sippets): no adult in the cast is prey to it by these words, and only the half-grown can be carried. Its sting is at the rear, and the rig lets a rear sting reach only what is behind it, so it has to turn its back to use it. Creeping up by scent gains nothing here: prey that sees, sees it from the same distance whatever the wind, and runs. No young are at the nest in the run.',
  // a dark, windy wood: a nest, two Snickets, and six Sippets about, three of them half grown
  run: (text, s) => { const w = new World(220, s, { light: 0.15 }); w.windy = true; w.region('made', 'a nest', 110, 110, 5); w.patch('flower', 110, 110, 90, { cap: 10, rate: 0.05, wear: 0 }); const prey = []; for (let i = 0; i < 6; i++) prey.push(spawn(w, preset('Sippets', PREY), i < 3 ? {} : { age: 100 }));
    const sp = preset('Snickets', text); spawn(w, sp, { x: 108, y: 110, energy: 0.6 }); spawn(w, sp, { x: 112, y: 110, energy: 0.6 }); const held = new Set(), home = new Set();
    for (let i = 0; i < 1500; i++) { step(w); for (const p of prey) { if (p.heldBy) held.add(p.id); else if (held.has(p.id) && p.alive && w.off(p, { x: 110, y: 110 })[2] < 12) home.add(p.id); } } return home.size; } });

entry({ name: 'Fidgets', from: FROM, unit: 'Grumbles brought down by an army of 8 in 1200 beats, of 2', atLeast: 1,
  says: 'The army travels together with no home. When one sees something big they all run at it, lock on and ride it, biting, until it falls, and then they eat. They go for any egg they see, and for their own kind from another home',
  text: d(`
    see bigger creature → approach (sprinting)
    touch bigger creature → bite (strong)
    see my group → stay near
    see my group → go the same way
    see egg → approach
    touch egg → bite
    see of another home → approach (sprinting)
    touch of another home → bite
    see meat → approach
    touch meat → bite
    touch form queen → give                        not when hungry
    always → wander (wide)
    Queen
      always → lay
      touch male → mate                            only when fertile
    Male
      touch form queen → mate                      only when fertile`),
  plainer: { 'only biting what it touches and wandering': `
    touch bigger creature → bite
    touch meat → bite
    touch egg → bite
    always → wander` },
  note: 'Does not pay: 1.4 of 2 Grumbles fall, against 0.9 for the plainer army on ten maps and 1.3 on thirty. One Fidget that bumps into a Grumble locks on and kills it alone, so running at it together adds nothing that can be counted. The prey are Grumbles that bite whatever small thing touches them, and swallow a Fidget that comes at the front. Locking on is the jaws\' doing and is the same in the plainer version. There is no queen, no egg and no second home in the run, so those rows are written and do not run.',
  // open heath with no edge to it, two Grumbles, and the army together some way off
  run: (text, s) => { const w = new World(260, s, { light: 1, torus: true }); for (const [x, y] of [[170, 90], [90, 190]]) spawn(w, preset('Grumbles', BITER), { x, y, energy: 0.7 });
    const sp = preset('Fidgets', text, { breed: { way: 'one breeder with helpers', breeder: 'queen', mating: 'once and lay for life' }, forms: { queen: { sheet: { brood: 0.6 } } } }); for (let i = 0; i < 8; i++) spawn(w, sp, { x: 30 + (i % 4) * 5, y: 30 + Math.floor(i / 4) * 5, home: 1, energy: 0.7 });
    run(w, 1200); return w.log.kills.filter((k) => k.kind === 'Grumbles' && k.by === 'Fidgets').length; } });

entry({ name: 'Galumphs', from: FROM, unit: 'large animals killed in 1500 beats, of a Lollop and a Clonk, with four Nubbins about', atLeast: 1,
  says: 'It ranges in long straight lines over wide country. When it is hungry it picks the biggest animal in sight, runs it down and breaks it open, shell or no shell',
  text: d(`
    see the biggest creature → approach (sprinting)     only when a little hungry
    touch creature → approach (sprinting)                only when a little hungry
    touch creature → bite (strong)                       only when a little hungry
    see meat → approach
    touch meat → bite
    see my kind → approach                               only when fertile
    touch my kind → mate                                 only when fertile
    feel gravid → lay
    always → wander (wide)`),
  plainer: { 'only biting what it touches and wandering': `
    touch creature → bite
    touch meat → bite
    always → wander` },
  note: '"Very few" and "slow to breed" are settings of the species and of the world and are not counted here: one Galumph hunts alone. Its mating rows are written and do not run.',
  // wide open highland with no edge to it: one Lollop and one Clonk a long way apart, and a few Nubbins that are not worth its while
  run: (text, s) => { const w = new World(320, s, { light: 1, ground: 'rock', torus: true }); w.patch('plant', 160, 160, 150, { cap: 12, rate: 0.03, wear: 0 });
    spawn(w, preset('Lollops', PREY), { x: 60 + w.rnd() * 60, y: 200 + w.rnd() * 60 }); spawn(w, preset('Clonks', PREY), { x: 200 + w.rnd() * 60, y: 60 + w.rnd() * 60 }); for (let i = 0; i < 4; i++) spawn(w, preset('Nubbins', PREY), {});
    spawn(w, preset('Galumphs', text, { breed: { eggs: 'a few large' }, grown: 900 }), { x: 160, y: 160, energy: 0.6 }); run(w, 1500); return w.log.kills.filter((k) => k.by === 'Galumphs' && k.kind !== 'Nubbins').length; } });

entry({ name: 'Grumbles', from: FROM, unit: 'kinds of food it eats in 1500 beats, of four on offer: buried roots, fruit, small prey and another animal\'s larder', atLeast: 3,
  says: 'A slow loner led by its nose. It digs up roots, goes to the fruit when it is in season, empties a larder it comes on, and takes a small animal when one is close enough to catch',
  text: d(`
    Mood
      Mother: Bond, lingers until calmed
    smell plant → approach                          only when a little hungry
    touch plant → bite                              only when a little hungry
    see a stand in fruit → approach                 only when autumn
    near smaller creature → approach (sprinting)    only when a little hungry
    touch smaller creature → approach
    touch smaller creature → bite (strong)
    smell meat → approach
    touch meat → bite
    near adult → raise Mother (quickly)             only when young
    see my Mother one → stay near (close)           only when young
    see my kind → approach                          only when fertile
    touch my kind → mate                            only when fertile
    feel gravid → lay
    feel a little hungry → wander (wide)
    always → wander (weak)`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    touch smaller creature → bite
    touch meat → bite
    always → wander` },
  note: 'Fails as run: 1.6 kinds of the four, against 3 set beforehand and 0.3 for the plainer one. It is slow, and having eaten one food it is not hungry enough to go looking for the next within the run. One adult in one autumn. Sleeping through winter is a setting of the species and is not run. A young one that follows its mother is written; that it learns her places is not, since a place is remembered only by the one that raised the mood there. With claws it eats buried food where it lies, so there is no row for digging. A larder has no row either: stored food is found by the nose like any other, and a row that went to every larder in sight kept it standing at an empty one.',
  // heath in autumn, with a little of each food and not enough of any one: buried roots in one corner, a stand in fruit in another, a larder with two pieces in it, and five Frizzles
  run: (text, s) => { const w = new World(200, s, { light: 1, season: 'autumn', torus: true }); w.patch('root', 50, 55, 14, { cap: 3, rate: 0.004, wear: 0, more: { buried: true } }); w.patch('fruit', 150, 55, 12, { cap: 3, rate: 0.004, wear: 0, season: 'autumn' }); w.region('made', 'a larder', 150, 150, 6); for (let i = 0; i < 2; i++) w.item('plant', 148 + w.rnd() * 4, 148 + w.rnd() * 4, { type: 'store', kept: true });
    for (let i = 0; i < 5; i++) spawn(w, preset('Frizzles', PREY), { x: 25 + w.rnd() * 50, y: 125 + w.rnd() * 50 }); const g = spawn(w, preset('Grumbles', text, { breed: { sleep: 'adults sleep through a season', eggs: 'a few large' } }), { x: 100, y: 100, energy: 0.4 }), kinds = new Set(); let last = -1;
    for (let i = 0; i < 1500; i++) { step(w); if (g.alive && g.just['just ate'] !== last) { last = g.just['just ate']; const it = g.justWho['just ate']; if (it) kinds.add(it.B || it.of === 'Frizzles' ? 'prey' : it.kept ? 'larder' : it.type === 'fruit' ? 'fruit' : it.type === 'root' ? 'root' : 'other'); } } kinds.delete('other'); return kinds.size; } });

// ---------------- scavengers
entry({ name: 'Mooches', from: FROM, unit: 'Mooches that fed at one dead animal, of 5 scattered over the dunes', atLeast: 3,
  says: 'Each ranges far on its own, nose down. The one that finds a dead animal eats and calls, and the others come from a long way off and feed too. Between finds they pick up seed',
  text: d(`
    Signals
      Here!: a call heard far
    smell meat → approach (strong)
    see meat → approach (strong)
    touch meat → bite                    only when a little hungry
    touch meat → call "Here!"
    hear "Here!" → approach              only when a little hungry
    smell seed → approach                only when hungry
    touch seed → bite                    only when hungry
    touch plant → bite                   only when hungry
    always → wander (wide)`),
  plainer: { 'only eating what it touches and wandering': `
    touch meat → bite
    touch seed → bite
    touch plant → bite
    always → wander` },
  note: 'One bite of meat fills a Mooch, so each can feed once at a find; the count is how many of the five got there.',
  // open dunes with no edge to them and a little seed, five Mooches scattered, and one large animal that has died somewhere
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'sand', torus: true }); w.patch('seed', 150, 150, 140, { kind: 'seed', cap: 8, rate: 0.01, wear: 0 }); const sp = preset('Mooches', text), ms = []; for (let i = 0; i < 5; i++) ms.push(spawn(w, sp, { energy: 0.45 }));
    const body = w.item('the dead', w.rnd() * 300, w.rnd() * 300, { type: 'meat', left: 4, of: 'Lollops' }), fed = new Set(); for (let i = 0; i < 1000; i++) { step(w); for (const c of ms) if (c.alive && c.just['just ate'] >= w.t && c.justWho['just ate'] === body) fed.add(c.id); } return fed.size; } });

entry({ name: 'Clonks', from: FROM, unit: 'bites eaten by a male and two females over six tides', atLeast: 12,
  says: 'It plods to what the tide has left and eats it. When it sees an animal carrying food it goes over, takes the food, puts it down and eats it. The females keep near the one male, and he goes for any other male',
  text: d(`
    Mood
      Lord: Bond, lingers until calmed
    see food left by the tide → approach
    see creature carrying → approach
    touch creature carrying → grab
    feel carrying → drop
    touch plant → bite
    touch meat → bite
    always → wander (weak)
    Male
      see male → approach (strong)
      touch male → bite
      see female → stay near
      touch female → mate                 only when fertile
    Female
      see male → raise Lord (quickly)
      see my Lord one → stay near (far)
      touch male → mate                   only when fertile
      feel gravid → lay`),
  plainer: { 'only eating what it touches and wandering': `
    touch plant → bite
    touch meat → bite
    always → wander` },
  note: 'The carriers are two Scrumps that pick up tide food and walk about with it. There is no second male, so the row that drives one off is written and does not run. The sheet gives Clonks hooks, which the description does not explain: taking food from a carrier needs no grip in the rig, and no row uses them.',
  // a sandy shore that the sea covers and uncovers, food left at the edge of each falling tide, and two Scrumps that carry it off
  run: (text, s) => { const w = new World(240, s, { light: 1, ground: 'sand' }), tide = shore(w, 0.12); for (let i = 0; i < 2; i++) spawn(w, preset('Scrumps', CARRIER), { x: 70 + i * 100, y: 120 });
    const sp = preset('Clonks', text), cs = [0, 1, 2].map((i) => spawn(w, sp, { x: 90 + i * 30, y: 130, sex: i ? 'female' : 'male', energy: 0.5 })); for (let i = 0; i < 1200; i++) { tide(); step(w); } return meals(cs); } });

// ---------------- living off the others
entry({ name: 'Fibs', from: FROM, unit: 'Fib young alive after 1400 beats, from one mated female near a nest of Scrumps', atLeast: 2,
  says: 'A female ready to lay goes quietly to another animal\'s nest, eats an egg there and lays her own. Her chicks hatch in it and beg as the host\'s own young do, and the hosts feed them',
  text: d(`
    see a nest → approach                      only when gravid
    touch a nest → lay                         only when gravid
    see egg → approach                         only when a little hungry
    touch egg → bite
    feel hungry → show "beg"                   only when young
    just grabbed → shed
    smell plant → approach                     only when hungry
    touch plant → bite
    see my kind → approach                     only when fertile
    touch my kind → mate                       only when fertile
    always → wander (weak)`),
  plainer: { 'only eating what it touches, wandering and breeding': `
    touch plant → bite
    touch egg → bite
    touch my kind → mate
    feel gravid → lay
    always → wander` },
  note: 'The hosts are two Scrumps that lay alone in a nest the setting gives them, stay by it, and feed whatever shows "beg" there. The female starts mated, in both versions. The host\'s display is a public word, so the chick only has to use the same one. Nothing grabs a Fib in the run, so the row that sheds the tail is written and does not run.',
  // a marsh with one nest and its two hosts, food round the nest, and a Fib that arrives from a distance
  run: (text, s) => { const w = new World(200, s, { light: 1, ground: 'mud' }); w.region('made', 'a nest', 100, 100, 5, { by: 'Scrumps' }); w.patch('plant', 100, 100, 30, { cap: 8, rate: 0.06, wear: 0 });
    const host = preset('Scrumps', HOST, { breed: { way: 'alone' }, grown: 400 }); for (let i = 0; i < 2; i++) spawn(w, host, { x: 96 + i * 8, y: 100, energy: 0.8 });
    const f = spawn(w, preset('Fibs', text, { grown: 400 }), { x: 40, y: 100, sex: 'female', energy: 0.9 }); f.gravid = 1; run(w, 1400); return w.creatures.filter((c) => c.kind === 'Fibs' && c !== f).length; } });

};
