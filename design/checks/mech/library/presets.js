// The twenty preset species of design/presets.md, section 3. See ../library.js for the form of an entry.
// Each is the whole brain of one preset, on the body the species sheet gives it (SHEET.PRESETS), in the kind of place presets.md puts it in.
// The plainer version is the same body with only "eat what it touches, wander", and breeding where the count is young.
// Where presets.md gives a preset a neighbour (its prey, its hunter, its host), the neighbour is that preset's body with a simple brain.
const S = require('../../rig/script.js');
module.exports = ({ entry, species, World, spawn, step, run, hunted, TAU, SHEET, MIND }) => {
const FROM = 'presets.md, section 3';
// a text as it is written here, with the indent of its first line taken off, so that only the rows of a block (Female, Male, a form) are indented
const d = (s) => { const lines = s.split('\n').filter((l) => l.trim()), n = Math.min(...lines.map((l) => /^ */.exec(l)[0].length)); return lines.map((l) => l.slice(n)).join('\n'); };
const preset = (name, text, more) => species(name, typeof text === 'string' ? d(text) : text, SHEET.PRESETS[name], more);
const count = (w, kind) => w.creatures.filter((c) => c.kind === kind).length, eggs = (w, kind) => w.items.filter((x) => x.kind === 'egg' && x.of === kind).length;
// the reader cannot take two settings in one pair of brackets (see `gap`). This gives it the first and sets the others on the instinct it makes
const SET = { weak: ['str', 'weak'], strong: ['str', 'strong'], creeping: ['pace', 'creep'], sprinting: ['pace', 'sprint'], quickly: ['speed', 'quickly'], slowly: ['speed', 'slowly'], close: ['dist', 'close'], mid: ['dist', 'mid'], far: ['dist', 'far'], 'far apart': ['dist', 'far'], tight: ['turn', 'tight'], wide: ['turn', 'wide'], medium: ['turn', 'medium'] };
const read = (text) => { const more = []; let k = 0; const one = d(text).split('\n').map((line) => { if (!line.includes('→')) return line; const m = /\(([^)]*,[^)]*)\)/.exec(line), at = k++; if (!m) return line; const ps = m[1].split(',').map((x) => x.trim()); more.push([at, ps.slice(1)]); return line.replace(m[0], '(' + ps[0] + ')'); }).join('\n'), brain = S.brainOf(one);
  for (const [at, ps] of more) for (const p of ps) { if (!SET[p]) throw new Error('not a setting: ' + p); brain.instincts[at][SET[p][0]] = SET[p][1]; } return brain; };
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
  note: 'What pays here is keeping still: the Glump has no eyes and feels only what moves. Spawning together at dusk is there to be seen and is not shown to pay by itself; nothing in this lake eats eggs. "The same night" is every dusk on which any of them is ready, since the rig has no rarer cue they could share.',
  // a deep lake with beds of coarse weed, through three days and nights, and one Glump that hunts by feeling movement
  run: (text, s) => { const w = new World(150, s, {}); w.region('water', 'deep water', 75, 75, 400); for (const [x, y] of [[40, 45], [110, 50], [75, 115]]) w.patch('weed', x, y, 20, { cap: 6, rate: 0.03, wear: 0, more: { bulky: true } });
    const sp = preset('Glimps', text, { breed: { way: 'both sexes in one' }, grown: 300 }); for (let i = 0; i < 6; i++) spawn(w, sp, { x: 60 + w.rnd() * 30, y: 55 + w.rnd() * 30, energy: 0.7 });
    spawn(w, preset('Glumps', GLUMP), { x: 125, y: 125, energy: 0.6 }); run(w, 1200); return count(w, 'Glimps') + eggs(w, 'Glimps'); } });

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

entry({ name: 'Glumps', from: FROM, unit: 'Glimps killed in 1500 beats in the dark, of 8, by a female with her male', atLeast: 3,
  says: 'In the dark of the deep the big female turns to whatever she feels moving and runs it down. The tiny male feels her pass, takes hold and rides her from then on; she feeds him when he begs, and they mate where they are',
  text: d(`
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
      feel hungry → show "Feed"                    only when clinging`),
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

// ---------------- scavengers
entry({ name: 'Mooches', from: FROM, unit: 'Mooches that fed at each of three dead animals, added up, of 15', atLeast: 6,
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
  // open dunes with no edge to them and a little seed, five Mooches scattered, and three large animals that die here and there, one after another
  run: (text, s) => { const w = new World(300, s, { light: 1, ground: 'sand', torus: true }); w.patch('seed', 150, 150, 140, { kind: 'seed', cap: 8, rate: 0.01, wear: 0 }); const sp = preset('Mooches', text), ms = []; for (let i = 0; i < 5; i++) ms.push(spawn(w, sp, { energy: 0.45 }));
    const dead = [], fed = new Set(); for (let i = 0; i < 1500; i++) { if (i % 450 === 60) dead.push(w.item('the dead', 40 + w.rnd() * 220, 40 + w.rnd() * 220, { type: 'meat', left: 4, of: 'Lollops' })); step(w); for (const c of ms) if (c.alive && c.just['just ate'] >= w.t && dead.includes(c.justWho['just ate'])) fed.add(c.id + ':' + c.justWho['just ate'].id); } return fed.size; } });

};
